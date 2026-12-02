// Hold Space to talk. Chrome listens on this computer and gives back the words once the person stops.
// The microphone stays off until Space goes down.

/** The speech language. Chrome's English pack for listening on the computer is en-US. */
const LOCALE = 'en-US';

/** How long listening goes on after Space comes up, in milliseconds. People let go while they still say the last word. */
const RELEASE_MS = 1000;

/** Space keeps its own job inside these elements. */
const TYPING = 'input, textarea, select, button';

/**
 * Starts hold-to-talk for the page.
 * Space starts a hold from anywhere outside a field or a button, and from the phrase box while it is empty.
 *
 * @param options - `canStart()` says whether a hold may start now. `onChange( talk )` gets { status, hearing, note } on every change. `onText( words )` gets the phrase once a hold ends.
 * Chrome hides an installed speech pack from a site that never asked for it. The first hold asks for it.
 */
export function holdToTalk( { canStart, onChange, onText } ) {
	const Recognition = globalThis.SpeechRecognition;
	const pack = { langs: [ LOCALE ], processLocally: true };
	// status: 'unsupported', 'downloadable', 'installing', 'ready', 'listening' or 'finishing'.
	const talk = { status: 'unsupported', hearing: '', note: '' };
	let recognizer = null;
	let releaseTimer = null;
	// True while Space is down during the first hold.
	let held = false;

	const set = ( changes ) => {
		Object.assign( talk, changes );
		onChange( { ...talk } );
	};

	// Chrome puts processLocally on the recognizers that can listen on the computer.
	if ( !Recognition || !( 'processLocally' in Recognition.prototype ) || !Recognition.available ) {
		return;
	}

	Recognition.available( pack ).then( ( answer ) => {
		set( { status: answer === 'available' ? 'ready' : answer === 'unavailable' ? 'unsupported' : 'downloadable' } );
	} );

	function start() {
		let failure = '';

		recognizer = new Recognition();
		Object.assign( recognizer, { lang: LOCALE, processLocally: true, continuous: true, interimResults: true } );
		recognizer.onresult = ( event ) => {
			set( { hearing: [ ...event.results ].map( ( result ) => result[ 0 ].transcript ).join( ' ' ).trim() } );
		};
		recognizer.onerror = ( event ) => {
			failure = event.error;
		};
		recognizer.onend = () => {
			const words = talk.hearing;
			const note = failure === 'not-allowed' ? 'Chrome does not have permission to use the microphone.'
				: words === '' ? 'I did not hear anything. Try again.'
				: '';

			recognizer = null;
			set( { status: 'ready', hearing: '', note } );

			if ( words !== '' ) {
				onText( words[ 0 ].toLocaleUpperCase( 'en' ) + words.slice( 1 ) );
			}
		};

		try {
			recognizer.start();
			set( { status: 'listening', hearing: '', note: '' } );
		} catch {
			recognizer = null;
			set( { note: 'Speech recognition failed. You can type.' } );
		}
	}

	// Keeps listening for a moment after Space comes up, then stops. The last words arrive once the recognizer ends.
	function release() {
		if ( talk.status !== 'listening' || releaseTimer !== null ) {
			return;
		}

		releaseTimer = setTimeout( () => {
			releaseTimer = null;
			set( { status: 'finishing' } );
			recognizer.stop();
		}, RELEASE_MS );
	}

	/**
	 * Asks Chrome for the speech pack. It starts to listen right after if Space is still down.
	 * The call needs a key press or a click. A pack that is already on the computer is ready at once.
	 */
	async function install() {
		set( { status: 'installing', note: '' } );

		const installed = await Recognition.install( pack ).catch( () => false );

		set( installed
			? { status: 'ready' }
			: { status: 'downloadable', note: 'Speech recognition could not be installed. You can type.' } );

		if ( installed && held ) {
			start();
		}
	}

	window.addEventListener( 'keydown', ( event ) => {
		if ( event.code !== 'Space' ) {
			return;
		}

		if ( talk.status === 'listening' || talk.status === 'finishing' ) {
			// A held key repeats. Every repeat would scroll the page or type a space.
			event.preventDefault();
			// Space down again during the extra moment keeps the same hold going.
			clearTimeout( releaseTimer );
			releaseTimer = null;
			return;
		}

		const inPhraseBox = event.target.matches?.( '[data-talk]' ) && event.target.value === '';
		const typing = event.target.closest?.( TYPING ) && !inPhraseBox;

		if ( talk.status === 'installing' && held ) {
			// The first hold is still down while Chrome gets the pack.
			event.preventDefault();
			return;
		}

		if ( event.repeat || typing || !canStart() ) {
			return;
		}

		if ( talk.status === 'ready' ) {
			event.preventDefault();
			start();
		} else if ( talk.status === 'downloadable' ) {
			event.preventDefault();
			held = true;
			install();
		}
	} );

	window.addEventListener( 'keyup', ( event ) => {
		if ( event.code === 'Space' ) {
			held = false;
			release();
		}
	} );

	// No keyup comes when the window loses focus during a hold.
	window.addEventListener( 'blur', () => {
		held = false;
		release();
	} );

}
