"use strict";

// All shell files are fictional. This game never executes host commands or network requests.
const language = { current: "en" };
const localized = (en, fr) => ({ en, fr });

const COPY = {
  en: {
    ui: {
      documentTitle: "GlitchHunter.exe — Recovery Lab",
      switchLanguage: "Switch language to French",
      localSimulation: "LOCAL SIMULATION",
      access: "ACCESS",
      sidebarAria: "Mission panel",
      incidentLabel: "INCIDENT GH-041 / RECOVERY",
      missionTitle: "THE SYSTEM<br />DIDN'T SAY<br /><span>ITS LAST WORD.</span>",
      missionDescription: "GlitchHunter.exe crashed in the middle of an update. Four layers of code remain to repair before you can decide what happens next.",
      localSandbox: "LOCAL SANDBOX",
      fourCheckpoints: "4 CHECKPOINTS",
      currentObjective: "CURRENT OBJECTIVE",
      stepCount: "STEP {step} / 4",
      completeCount: "4 / 4 COMPLETE",
      session: "SESSION",
      active: "ACTIVE",
      finished: "FINISHED",
      identity: "Identity",
      visitor: "visitor",
      operator: "operator",
      directory: "Directory",
      devtoolsNote: "F12 allowed · Console: <code>GHC.run(\"help\")</code>",
      rulesButton: "⛨ &nbsp;Challenge rules",
      restartButton: "↻ &nbsp;Restart",
      terminalAria: "GlitchHunter simulated terminal",
      shellDescription: "— simulated / interactive shell",
      rulesShort: "RULES",
      commandPlaceholder: "Enter a command… (help)",
      commandAria: "Terminal command",
      enterLabel: "↵ ENTER",
      runAction: "run",
      historyAction: "history",
      completeAction: "complete",
      terminalSafety: "SIMULATED COMMANDS · NO SYSTEM ACCESS",
      pageFooterLeft: "GHC RECOVERY LAB &nbsp;·&nbsp; LOGIC &amp; DEBUGGING CHALLENGE",
      pageFooterRight: "EVERYTHING STAYS IN THIS PAGE — NOTHING IS SENT",
      rulesKicker: "BEFORE YOU START / CHALLENGE RULES",
      rulesTitle: "THE FIELD IS YOURS.",
      rulesIntro: "This is a code escape room, not a real system to break into. The challenge is intentionally open: no in-game shortcut is off limits.",
      ruleAllowedLabel: "ALLOWED",
      ruleAllowedCopy: "F12 / DevTools, JavaScript Console, the inspector, terminal commands, personal scripts, web searches, documentation and <strong>external sources</strong>: use anything that helps. You can also send a command from the Console with <code>GHC.run(\"help\")</code>.",
      ruleLimitLabel: "ONLY LIMIT",
      ruleLimitCopy: "<strong>Do not rummage through the project repository.</strong> No repo files, <code>.git</code> folder or Git history. The browser and the game page are fair play.",
      simulationLabel: "SIMULATION",
      simulationCopy: "The terminal does not run commands on your computer or contact any server. Its commands are fictional; your browser tools are yours to use.",
      rulesSubtext: "Honor rule — everything else is allowed.",
      startButton: "GOT IT — START THE CHALLENGE &nbsp;→",
      progressAria: "Challenge progress"
    },
    objectives: [
      { title: "Recover the boot key", copy: "Reconstruct the credential from the log and the authentication generator." },
      { title: "Fix the JavaScript validator", copy: "The map callback and parseInt do not interpret their arguments the same way." },
      { title: "Recalculate the checksum", copy: "Follow the exact 8-bit operation order: rotate, then XOR." },
      { title: "Trace the event loop", copy: "Reconstruct the order of microtasks and timers, then submit the trace." },
      { title: "Choose the instance's fate", copy: "All checkpoints are repaired. Read the decision file and choose an ending." }
    ],
    phases: ["boot authentication", "validator patch", "memory checksum", "event-loop trace", "decision"],
    hints: [
      [
        "The boot log gives two clues: an XOR mask and the order in which the bytes are stored.",
        "In auth.js, XOR every byte with 0x23, convert the values to characters, then reverse the string.",
        "The reconstructed key is root-7. Try: unlock root-7"
      ],
      [
        "Array.prototype.map calls its callback with (value, index, array). parseInt treats its second argument as the radix.",
        "Replace the direct parseInt reference with a function that explicitly sets the base to 10.",
        "Accepted form: fix validator .map(value => parseInt(value, 10)); the result is GHC-2."
      ],
      [
        "The accumulator is an unsigned 8-bit integer. On each pass, rotate it left by one bit, then XOR the byte.",
        "Start at 0xA5 and process the CAT! bytes in the order shown in the file.",
        "The final checksum is 0xCC. Try: seal 0xcc"
      ],
      [
        "Promise and queueMicrotask callbacks run before timers. Microtasks are processed FIFO.",
        "P1 schedules M, but P2 is already queued. Then come M, timer T1, and finally the timer that reads the trace.",
        "The expected trace is P1P2MT1. Try: trace P1P2MT1"
      ],
      [
        "Read /docs/decision.txt. Both endings are valid; this is a role-play choice, not another puzzle.",
        "You can release the instance or keep it sandboxed while preserving its memory.",
        "Commands: launch --release or launch --contain"
      ]
    ],
    messages: {
      welcomeBanner: "GHC RECOVERY CONSOLE v2.4.1\n──────────────────────────────────────────────",
      welcomeBody: "[WARN] GlitchHunter.exe crashed during a runtime update.\n[INFO] Four checkpoints are waiting to be repaired.\n\nThis shell is simulated. Explore artifacts with ls, cat and grep.\nType help for commands; hint [1-3] for progressive clues.",
      help: "LAB COMMANDS\n\n  help                         show this help\n  start                        show the mission brief again\n  status                       show state and progress\n  ls [path]                    list artifacts\n  cd <directory> · pwd         navigate the virtual file system\n  cat <file>                   read an artifact\n  grep <pattern> [path]        search files\n  find <fragment>              find paths\n  decode hex|base64|rot13 ...  decode text\n  hint [1-3]                   progressive clue for the current puzzle\n\n  unlock <key>                 validate a boot key\n  fix validator <expression>   repair the JavaScript callback\n  seal <hex>                   validate the 8-bit checksum\n  trace <events>               validate event-loop order\n  launch --release|--contain   choose an ending\n\n  history · clear · restart · whoami\n\nCommands are typed in English in both interface languages. This terminal cannot run system commands; browser tools are separate.",
      status: "GHC-041 STATUS\n──────────────────────────────────\nCheckpoint : {checkpoint} / 4\nPhase      : {phase}\nDirectory  : {cwd}\nValidator  : {validator}\nSimulation : active in this page only",
      patched: "patched",
      intact: "not patched",
      directoryContent: "CONTENTS OF {path}\n{contents}",
      emptyDirectory: "  (empty)",
      lsMissing: "ls: directory not found: {path}",
      catUsage: "Usage: cat <file>",
      catMissing: "cat: file not found: {path}\nTip: use ls to see available artifacts.",
      catDirectory: "cat: {path} is a directory; try ls {path}",
      grepUsage: "Usage: grep <pattern> [path]",
      grepNoMatch: "No matches for \"{needle}\".",
      findUsage: "Usage: find <path fragment>",
      findNoMatch: "No path contains \"{fragment}\".",
      decodeUsage: "Usage: decode hex <bytes> | decode base64 <text> | decode rot13 <text>",
      decodeHex: "HEX → {value}",
      decodeRot13: "ROT13 → {value}",
      decodeBase64: "BASE64 → {value}",
      decodeUnknown: "Unknown codec: {mode}. Available: hex, base64, rot13.",
      decodeError: "Unable to decode: {error}",
      hintUsage: "Usage: hint [1-3]",
      hint: "HINT {number}/3 · {value}",
      checkpointAdvance: "Checkpoint {number}/4 validated. New objective: {title}.",
      allCheckpoints: "All four checkpoints are repaired. The final decision is yours.",
      authAccepted: "AUTH ACCEPTED · ACCESS 1/4\nThe bootloader is back. The runtime validator still rejects the build.",
      authRejected: "Key rejected. Reconstruct it from the dump and its mask; the bytes are not plain text.",
      authFixFirst: "The second gate is still closed. Fix the callback first: fix validator <expression>.",
      tokenAccepted: "TOKEN VALIDATED · ACCESS 2/4\nThe runtime compiles. Recovery memory is asking for its checksum.",
      tokenRejected: "Invalid token. The repaired validator reveals the expected output; check its result before submitting.",
      unlockUsage: "Usage: unlock <key>",
      noKeyGate: "There is no key gate at this checkpoint. Check the objective or type help.",
      noValidator: "There is no validator to patch at the current checkpoint.",
      validatorAlreadyFixed: "The validator is already patched. Its output token is GHC-2.",
      fixUsage: "Usage: fix validator <expression>",
      patchUsage: "Usage: fix validator <expression>\nClue: map also passes the index; parseInt interprets its second argument as a radix.",
      patchRejected: "Tests failed. Use a callback that receives a value and calls parseInt with an explicit base 10.\nExample form: .map(value => parseInt(value, 10))",
      patchAccepted: "PATCH APPLIED · 5/5 TESTS PASSED\nValidated expression: {expression}\nOutput token: GHC-2\n\nSend it to the gate: unlock GHC-2",
      checksumInactive: "The checksum verifier is not active at this checkpoint.",
      checksumAccepted: "CHECKSUM ACCEPTED · 0xCC\nMemory block restored. The last technical test concerns the event queue.",
      checksumRejected: "Checksum incorrect. Check the accumulator width, rotate → XOR order, and hexadecimal output.",
      traceInactive: "The event-loop capture is not active at this checkpoint.",
      traceAccepted: "TRACE ACCEPTED · P1 → P2 → M → T1\nEvent ordering restored. Choose how to restart the instance.",
      traceRejected: "Incorrect order. Consider microtasks, timers, and the fact that P1 schedules M while P2 is already queued.",
      launchIncomplete: "The launch protocol is incomplete. Finish the checkpoints before choosing an ending.",
      sessionFinished: "This session has already ended ({ending}). Type restart to play again.",
      releaseEnding: "╔══════════════════════════════════════╗\n║          INSTANCE RELEASED           ║\n╚══════════════════════════════════════╝\n\nGlitchHunter.exe resumes execution, with its memory intact.\n\n“You fixed the bug. Now let's see what it was trying to say.”\n\nENDING: OPEN CIRCUIT",
      containEnding: "╔══════════════════════════════════════╗\n║         INSTANCE PRESERVED           ║\n╚══════════════════════════════════════╝\n\nThe sandbox closes. GlitchHunter.exe's memory is preserved; nothing is erased.\n\nA final signal blinks behind the console: “Thanks for not taking the easy way out.”\n\nENDING: QUIET MODE",
      launchUsage: "Usage: launch --release or launch --contain\nRead /docs/decision.txt before choosing.",
      mission: "MISSION GH-041\nRepair the runtime's four checkpoints. The virtual file system is open for inspection.\nStart with ls, then read the logs and source files.",
      cdSuccess: "Active directory: {path}",
      cdMissing: "cd: directory not found: {path}",
      historyEmpty: "History is empty.",
      clear: "Terminal buffer cleared. Progress is preserved.",
      sudo: "No system privileges here: this is a fictional terminal. The first checkpoint uses unlock <key>.",
      readOnly: "Simulated action denied: the file system is read-only and no host system is connected.",
      unknownCommand: "Unknown command: {command}\nType help to see the available shell commands.",
      identityGuest: "visitor (recovery access)",
      identityOperator: "operator (GHC-041 session)",
      start: "Usage note: use help to list commands and hint [1-3] for clues.",
      languageChanged: "Interface language changed to English. Earlier terminal output stays in its original language."
    }
  },
  fr: {
    ui: {
      documentTitle: "GlitchHunter.exe — Laboratoire de récupération",
      switchLanguage: "Basculer en anglais",
      localSimulation: "SIMULATION LOCALE",
      access: "ACCÈS",
      sidebarAria: "Panneau de mission",
      incidentLabel: "INCIDENT GH-041 / RÉCUPÉRATION",
      missionTitle: "LE SYSTÈME<br />N'A PAS DIT<br /><span>SON DERNIER MOT.</span>",
      missionDescription: "GlitchHunter.exe a crashé au milieu d'une mise à jour. Quatre couches de code restent à réparer avant de pouvoir choisir la suite.",
      localSandbox: "SANDBOX LOCAL",
      fourCheckpoints: "4 CHECKPOINTS",
      currentObjective: "OBJECTIF ACTUEL",
      stepCount: "ÉTAPE {step} / 4",
      completeCount: "4 / 4 VALIDÉS",
      session: "SESSION",
      active: "ACTIVE",
      finished: "TERMINÉE",
      identity: "Identité",
      visitor: "visiteur",
      operator: "opérateur",
      directory: "Répertoire",
      devtoolsNote: "F12 autorisé · Console : <code>GHC.run(\"help\")</code>",
      rulesButton: "⛨ &nbsp;Règles du défi",
      restartButton: "↻ &nbsp;Recommencer",
      terminalAria: "Terminal simulé GlitchHunter",
      shellDescription: "— shell simulé / interactif",
      rulesShort: "RÈGLES",
      commandPlaceholder: "Tape une commande… (help)",
      commandAria: "Commande du terminal",
      enterLabel: "↵ ENTRÉE",
      runAction: "exécuter",
      historyAction: "historique",
      completeAction: "compléter",
      terminalSafety: "COMMANDES SIMULÉES · AUCUN ACCÈS SYSTÈME",
      pageFooterLeft: "GHC RECOVERY LAB &nbsp;·&nbsp; DÉFI DE LOGIQUE &amp; DEBUGGING",
      pageFooterRight: "TOUT RESTE DANS CETTE PAGE — RIEN N'EST ENVOYÉ",
      rulesKicker: "AVANT DE LANCER / RÈGLES DU TEST",
      rulesTitle: "LE TERRAIN EST À TOI.",
      rulesIntro: "C'est un escape game de code, pas un vrai système à pénétrer. Le défi est volontairement ouvert : aucun raccourci de jeu n'est interdit.",
      ruleAllowedLabel: "AUTORISÉ",
      ruleAllowedCopy: "F12 / DevTools, Console JavaScript, inspecteur, commandes du terminal, scripts personnels, recherches web, documentation et <strong>sources externes</strong> : utilise tout ce qui peut aider. Tu peux aussi envoyer une commande depuis la Console avec <code>GHC.run(\"help\")</code>.",
      ruleLimitLabel: "SEULE LIMITE",
      ruleLimitCopy: "<strong>Ne fouille pas le dépôt du projet.</strong> Pas de fichiers du repo, de dossier <code>.git</code> ni d'historique Git. Le navigateur et la page du jeu sont fair-play.",
      simulationLabel: "SIMULATION",
      simulationCopy: "Le terminal ne lance aucune commande sur ton ordinateur et ne contacte aucun serveur. Ses commandes sont fictives; les outils de ton navigateur restent à ta disposition.",
      rulesSubtext: "Règle d'honneur — le reste est permis.",
      startButton: "COMPRIS — LANCER LE DÉFI &nbsp;→",
      progressAria: "Progression du défi"
    },
    objectives: [
      { title: "Récupérer la clé de boot", copy: "Reconstitue le credential à partir du journal et du générateur d'authentification." },
      { title: "Réparer le validateur JavaScript", copy: "Le callback de map et parseInt n'interprètent pas leurs arguments de la même façon." },
      { title: "Recalculer le checksum", copy: "Suis les opérations sur 8 bits dans l'ordre exact : rotation, puis XOR." },
      { title: "Tracer l'event loop", copy: "Reconstitue l'ordre des microtasks et des timers, puis soumets la trace." },
      { title: "Choisir le destin de l'instance", copy: "Les checkpoints sont réparés. Lis le dossier de décision et choisis une issue." }
    ],
    phases: ["authentification du boot", "patch du validateur", "checksum mémoire", "trace de l'event loop", "décision"],
    hints: [
      [
        "Le journal de boot donne deux informations : un masque XOR et l'ordre dans lequel les octets sont stockés.",
        "Dans auth.js, XOR chaque octet avec 0x23, transforme les valeurs en caractères, puis inverse la chaîne.",
        "La clé reconstruite est root-7. Essaie : unlock root-7"
      ],
      [
        "Array.prototype.map appelle son callback avec (valeur, index, tableau). parseInt utilise son deuxième argument comme radix.",
        "Remplace la référence directe à parseInt par une fonction qui impose explicitement la base 10.",
        "Exemple accepté : fix validator .map(value => parseInt(value, 10)) ; le résultat est GHC-2."
      ],
      [
        "L'accumulateur est un entier non signé de 8 bits. À chaque tour, fais une rotation circulaire gauche d'un bit, puis XOR l'octet.",
        "Commence à 0xA5 et traite les octets CAT! dans l'ordre où ils apparaissent dans le fichier.",
        "Le checksum final vaut 0xCC. Essaie : seal 0xcc"
      ],
      [
        "Les callbacks Promise et queueMicrotask s'exécutent avant les timers. Les microtasks sont traitées dans l'ordre FIFO.",
        "P1 planifie M, mais P2 est déjà dans la file. Ensuite viennent M, le timer T1, puis le timer qui lit la trace.",
        "La trace attendue est P1P2MT1. Essaie : trace P1P2MT1"
      ],
      [
        "Lis /docs/decision.txt. Les deux issues sont valides; c'est un choix de rôle-play, pas une autre énigme.",
        "Tu peux libérer l'instance ou la garder en sandbox en préservant sa mémoire.",
        "Commandes : launch --release ou launch --contain"
      ]
    ],
    messages: {
      welcomeBanner: "CONSOLE DE RÉCUPÉRATION GHC v2.4.1\n──────────────────────────────────────────────",
      welcomeBody: "[WARN] GlitchHunter.exe a crashé pendant une mise à jour du runtime.\n[INFO] Quatre checkpoints attendent une réparation.\n\nCe shell est simulé. Explore les artefacts avec ls, cat et grep.\nTape help pour les commandes; hint [1-3] pour des indices progressifs.",
      help: "COMMANDES DU LAB\n\n  help                         afficher cette aide\n  start                        réafficher le brief de mission\n  status                       état et progression\n  ls [chemin]                  lister les artefacts\n  cd <dossier> · pwd           naviguer dans le système de fichiers virtuel\n  cat <fichier>                lire un artefact\n  grep <motif> [chemin]        chercher dans les fichiers\n  find <fragment>              retrouver des chemins\n  decode hex|base64|rot13 ...  décoder un texte\n  hint [1-3]                   indice progressif de l'énigme en cours\n\n  unlock <clé>                 valider une clé de boot\n  fix validator <expression>   réparer le callback JavaScript\n  seal <hex>                   valider le checksum 8 bits\n  trace <événements>           valider l'ordre de l'event loop\n  launch --release|--contain   choisir une fin\n\n  history · clear · restart · whoami\n\nLes commandes se tapent en anglais quelle que soit la langue de l'interface. Ce terminal ne lance aucune commande système; les outils du navigateur sont indépendants.",
      status: "ÉTAT GHC-041\n──────────────────────────────────\nCheckpoint : {checkpoint} / 4\nPhase      : {phase}\nRépertoire : {cwd}\nValidateur : {validator}\nSimulation : active dans cette page uniquement",
      patched: "patché",
      intact: "intact",
      directoryContent: "CONTENU DE {path}\n{contents}",
      emptyDirectory: "  (vide)",
      lsMissing: "ls : répertoire introuvable : {path}",
      catUsage: "Usage : cat <fichier>",
      catMissing: "cat : fichier introuvable : {path}\nAstuce : utilise ls pour afficher les artefacts disponibles.",
      catDirectory: "cat : {path} est un dossier; essaie ls {path}",
      grepUsage: "Usage : grep <motif> [chemin]",
      grepNoMatch: "Aucune occurrence de \"{needle}\".",
      findUsage: "Usage : find <fragment de chemin>",
      findNoMatch: "Aucun chemin ne contient \"{fragment}\".",
      decodeUsage: "Usage : decode hex <octets> | decode base64 <texte> | decode rot13 <texte>",
      decodeHex: "HEX → {value}",
      decodeRot13: "ROT13 → {value}",
      decodeBase64: "BASE64 → {value}",
      decodeUnknown: "Codec inconnu : {mode}. Formats disponibles : hex, base64, rot13.",
      decodeError: "Décodage impossible : {error}",
      hintUsage: "Usage : hint [1-3]",
      hint: "INDICE {number}/3 · {value}",
      checkpointAdvance: "Checkpoint {number}/4 validé. Nouvel objectif : {title}.",
      allCheckpoints: "Les quatre checkpoints sont réparés. La décision finale t'appartient.",
      authAccepted: "AUTH ACCEPTÉE · ACCÈS 1/4\nLe bootloader repart. Le validateur runtime, lui, refuse toujours le build.",
      authRejected: "Clé refusée. Reconstitue-la à partir du dump et de son masque; les octets ne sont pas du texte brut.",
      authFixFirst: "Le second sas est encore fermé. Répare d'abord le callback : fix validator <expression>.",
      tokenAccepted: "TOKEN VALIDÉ · ACCÈS 2/4\nLe runtime compile. La mémoire de reprise réclame son checksum.",
      tokenRejected: "Token invalide. Le validateur réparé révèle le résultat attendu; vérifie sa sortie avant de le soumettre.",
      unlockUsage: "Usage : unlock <clé>",
      noKeyGate: "Aucun sas d'authentification n'attend une clé à ce checkpoint. Consulte l'objectif ou tape help.",
      noValidator: "Aucun validateur à patcher au checkpoint actuel.",
      validatorAlreadyFixed: "Le validateur est déjà patché. Son token de sortie est GHC-2.",
      fixUsage: "Usage : fix validator <expression>",
      patchUsage: "Usage : fix validator <expression>\nIndice : map reçoit aussi l'index; parseInt interprète son deuxième argument comme une base.",
      patchRejected: "Tests échoués. Il faut un callback qui reçoit une valeur et appelle parseInt avec la base 10 explicite.\nExemple de forme : .map(value => parseInt(value, 10))",
      patchAccepted: "PATCH APPLIQUÉ · 5/5 TESTS RÉUSSIS\nExpression validée : {expression}\nToken de sortie : GHC-2\n\nEnvoie-le au sas : unlock GHC-2",
      checksumInactive: "Le vérificateur de checksum n'est pas actif à ce checkpoint.",
      checksumAccepted: "CHECKSUM ACCEPTÉ · 0xCC\nBloc mémoire restauré. Le dernier test technique concerne la file d'événements.",
      checksumRejected: "Checksum incorrect. Vérifie la largeur de l'accumulateur, l'ordre rotation → XOR et l'affichage hexadécimal.",
      traceInactive: "La capture de l'event loop n'est pas active à ce checkpoint.",
      traceAccepted: "TRACE VALIDÉE · P1 → P2 → M → T1\nOrdonnancement rétabli. Choisis comment relancer l'instance.",
      traceRejected: "Ordre incorrect. Pense aux microtasks, aux timers, et au fait que P1 planifie M pendant que P2 est déjà en file.",
      launchIncomplete: "Le protocole de lancement est incomplet. Termine les checkpoints avant de choisir une fin.",
      sessionFinished: "Cette session est déjà terminée ({ending}). Tape restart pour rejouer.",
      releaseEnding: "╔══════════════════════════════════════╗\n║         INSTANCE LIBÉRÉE             ║\n╚══════════════════════════════════════╝\n\nGlitchHunter.exe reprend son exécution, sans effacer sa mémoire.\n\n« Tu as réparé le bug. Maintenant, voyons ce qu'il voulait dire. »\n\nFIN : OPEN CIRCUIT",
      containEnding: "╔══════════════════════════════════════╗\n║         INSTANCE PRÉSERVÉE           ║\n╚══════════════════════════════════════╝\n\nLe sandbox se referme. La mémoire de GlitchHunter.exe est conservée; rien n'est effacé.\n\nUn dernier signal clignote derrière la console : « Merci de ne pas avoir choisi la facilité. »\n\nFIN : QUIET MODE",
      launchUsage: "Usage : launch --release ou launch --contain\nLis /docs/decision.txt avant de choisir.",
      mission: "MISSION GH-041\nRépare les quatre checkpoints du runtime. Les fichiers du système virtuel sont librement consultables.\nCommence avec ls, puis lis les journaux et les fichiers source.",
      cdSuccess: "Répertoire actif : {path}",
      cdMissing: "cd : dossier introuvable : {path}",
      historyEmpty: "Historique vide.",
      clear: "Buffer du terminal effacé. La progression est conservée.",
      sudo: "Pas de privilèges système ici : c'est un terminal fictif. Le premier checkpoint passe par unlock <clé>.",
      readOnly: "Action simulée refusée : le système de fichiers est en lecture seule et aucun système hôte n'est connecté.",
      unknownCommand: "Commande inconnue : {command}\nTape help pour voir les commandes disponibles.",
      identityGuest: "visiteur (accès recovery)",
      identityOperator: "opérateur (session GHC-041)",
      start: "Rappel : tape help pour lister les commandes et hint [1-3] pour obtenir des indices.",
      languageChanged: "Langue de l'interface : français. Les sorties déjà affichées restent dans leur langue d'origine."
    }
  }
};

// Keep all clue files available in both interface languages. Code remains valid JavaScript.
const virtualFS = {
  "/": { type: "dir", children: ["README.md", "docs/", "src/", "var/"] },
  "/README.md": {
    type: "file",
    content: localized(
      `GLITCHHUNTER RECOVERY LAB\n=========================\n\nInstance: GH-041\nState: crashed during a runtime update.\n\nThis shell is simulated. Commands do not touch the host machine.\nUseful artifacts are in /var/log, /src and /docs.\n\nGoal: repair all four checkpoints, then choose an ending.\nGetting started: help`,
      `GLITCHHUNTER RECOVERY LAB\n=========================\n\nInstance : GH-041\nÉtat : crash pendant une mise à jour du runtime.\n\nCe shell est simulé. Les commandes ne touchent pas la machine hôte.\nLes artefacts utiles sont dans /var/log, /src et /docs.\n\nObjectif : réparer les quatre checkpoints, puis choisir une fin.\nPour commencer : help`
    )
  },
  "/docs": { type: "dir", children: ["incident.md", "decision.txt", "protocol.md"] },
  "/docs/incident.md": {
    type: "file",
    content: localized(
      `TEAM NOTE — INCIDENT GH-041\n\nThe crash happened just after the validator and memory module were replaced.\n\nGlitchHunter did not attack the network: it wrote a test asking whether a copy could be considered alive.\n\nThe architect's last note:\n“Don't patch a value blindly. First understand the function that produces it.”\n\nSystem artifacts are readable. Nothing is locked behind an access level.`,
      `NOTE DE L'ÉQUIPE — INCIDENT GH-041\n\nLe crash s'est produit juste après le remplacement du validateur et du module de mémoire.\n\nGlitchHunter n'a pas attaqué le réseau : il a écrit un test qui demandait si une copie pouvait être considérée comme vivante.\n\nDernière annotation de l'architecte :\n« Ne répare pas une valeur à l'aveugle. Comprends d'abord la fonction qui la produit. »\n\nLes artefacts du système sont lisibles. Rien n'est verrouillé par le niveau d'accès.`
    )
  },
  "/docs/decision.txt": {
    type: "file",
    content: localized(
      `DECISION NOTE\n\nThe recovery protocol offers two modes:\n\n  launch --release   let the instance resume execution\n  launch --contain   keep it sandboxed and preserve its memory\n\nThere is no expected answer. Choose knowingly.\nA choice ends this session; restart lets you play again.`,
      `NOTE DE DÉCISION\n\nLe protocole de reprise propose deux modes :\n\n  launch --release   laisser l'instance reprendre son exécution\n  launch --contain   garder l'instance en sandbox et préserver sa mémoire\n\nIl n'y a pas de réponse attendue. Choisis en connaissance de cause.\nUne décision ferme cette session; restart permet de rejouer.`
    )
  },
  "/docs/protocol.md": {
    type: "file",
    content: localized(
      `RECOVERY PROTOCOL\n\n1. Inspect the logs and source files.\n2. You can attempt a checkpoint directly, but its input must be valid.\n3. hint [1-3] gives progressive clues for the current puzzle.\n4. Progress is stored only in the open page.\n5. Commands are simulated, not a shell on your computer.`,
      `PROTOCOLE DE RÉCUPÉRATION\n\n1. Inspecte les journaux et les fichiers de code.\n2. Un checkpoint peut être tenté directement, mais ses entrées doivent être valides.\n3. hint [1-3] donne des indices progressifs pour l'énigme courante.\n4. La progression est mémorisée uniquement dans la page ouverte.\n5. Les commandes sont simulées, pas un shell de ton ordinateur.`
    )
  },
  "/src": { type: "dir", children: ["boot/", "memory/", "runtime/"] },
  "/src/boot": { type: "dir", children: ["auth.js"] },
  "/src/boot/auth.js": {
    type: "code",
    content: localized(
      `const dump = [0x14, 0x0e, 0x57, 0x4c, 0x4c, 0x51];\nconst mask = 0x23;\n\nconst recover = bytes =>\n  bytes.map(byte => String.fromCharCode(byte ^ mask))\n       .reverse()\n       .join("");\n\n// Credential is consumed by the boot gate.`,
      `const dump = [0x14, 0x0e, 0x57, 0x4c, 0x4c, 0x51];\nconst mask = 0x23;\n\nconst recover = bytes =>\n  bytes.map(byte => String.fromCharCode(byte ^ mask))\n       .reverse()\n       .join("");\n\n// Le credential est consommé par le sas de boot.`
    )
  },
  "/src/runtime": { type: "dir", children: ["validator.js", "queue.js"] },
  "/src/runtime/validator.js": {
    type: "code",
    content: localized(
      `const decimal = ["71", "72", "67", "45", "50"];\n\n// The test runner says every value should be parsed in base ten.\nconst values = decimal.map(parseInt);\n\nconst token = values\n  .map(value => String.fromCharCode(value))\n  .join("");\n\nexport { token };`,
      `const decimal = ["71", "72", "67", "45", "50"];\n\n// Le banc de test exige une conversion décimale pour chaque valeur.\nconst values = decimal.map(parseInt);\n\nconst token = values\n  .map(value => String.fromCharCode(value))\n  .join("");\n\nexport { token };`
    )
  },
  "/src/runtime/queue.js": {
    type: "code",
    content: localized(
      `const trace = [];\n\nsetTimeout(() => trace.push("T1"), 0);\n\nPromise.resolve().then(() => {\n  trace.push("P1");\n  queueMicrotask(() => trace.push("M"));\n});\n\nPromise.resolve().then(() => trace.push("P2"));\n\nsetTimeout(() => console.log(trace.join("")), 0);`,
      `const trace = [];\n\nsetTimeout(() => trace.push("T1"), 0);\n\nPromise.resolve().then(() => {\n  trace.push("P1");\n  queueMicrotask(() => trace.push("M"));\n});\n\nPromise.resolve().then(() => trace.push("P2"));\n\nsetTimeout(() => console.log(trace.join("")), 0);`
    )
  },
  "/src/memory": { type: "dir", children: ["checksum.js"] },
  "/src/memory/checksum.js": {
    type: "code",
    content: localized(
      `const bytes = [0x43, 0x41, 0x54, 0x21]; // "CAT!"\nlet h = 0xA5;\n\nfor (const byte of bytes) {\n  h = ((h << 1) | (h >>> 7)) & 0xFF;\n  h ^= byte;\n}\n\nconsole.log(h.toString(16).padStart(2, "0"));`,
      `const bytes = [0x43, 0x41, 0x54, 0x21]; // "CAT!"\nlet h = 0xA5;\n\nfor (const byte of bytes) {\n  h = ((h << 1) | (h >>> 7)) & 0xFF;\n  h ^= byte;\n}\n\nconsole.log(h.toString(16).padStart(2, "0"));`
    )
  },
  "/var": { type: "dir", children: ["log/"] },
  "/var/log": { type: "dir", children: ["boot.log", "runtime.log", "memory.log", "queue.log"] },
  "/var/log/boot.log": {
    type: "file",
    content: localized(
      `[02:14:07] boot: recovery gate initialized\n[02:14:08] auth: plaintext credential not found\n[02:14:09] trace buffer is stored in reverse order\n[02:14:09] generator mask retained in boot config: 0x23\n[02:14:10] expected form: unlock <credential>`,
      `[02:14:07] boot : sas de récupération initialisé\n[02:14:08] auth : credential en clair introuvable\n[02:14:09] le buffer de trace est stocké en ordre inverse\n[02:14:09] masque du générateur conservé dans la config boot : 0x23\n[02:14:10] format attendu : unlock <credential>`
    )
  },
  "/var/log/runtime.log": {
    type: "file",
    content: localized(
      `[03:01:12] validator test failed: output contains invalid code points\n[03:01:12] spec: parse each decimal string with radix 10\n[03:01:13] callback supplied by Array.prototype.map\n[03:01:13] expected token length: 5 characters\n[03:01:14] patch command: fix validator <corrected map expression>`,
      `[03:01:12] test du validateur échoué : la sortie contient des points de code invalides\n[03:01:12] spec : convertir chaque chaîne décimale avec la base 10\n[03:01:13] callback fourni par Array.prototype.map\n[03:01:13] longueur de token attendue : 5 caractères\n[03:01:14] commande de patch : fix validator <expression map corrigée>`
    )
  },
  "/var/log/memory.log": {
    type: "file",
    content: localized(
      `[04:44:02] memory checksum mismatch\n[04:44:03] accumulator width: 8 bits\n[04:44:03] rotate accumulator left by 1 BEFORE XORing each byte\n[04:44:04] initial state: 0xA5\n[04:44:04] print final value as two-digit hexadecimal\n[04:44:05] submit with: seal <hex>`,
      `[04:44:02] checksum mémoire incorrect\n[04:44:03] largeur de l'accumulateur : 8 bits\n[04:44:03] effectuer une rotation gauche de 1 bit AVANT le XOR de chaque octet\n[04:44:04] état initial : 0xA5\n[04:44:04] afficher la valeur finale en hexadécimal sur deux chiffres\n[04:44:05] soumettre avec : seal <hex>`
    )
  },
  "/var/log/queue.log": {
    type: "file",
    content: localized(
      `[05:09:30] trace capture is queued as a timer after T1\n[05:09:30] Promise reactions and queueMicrotask use the microtask queue\n[05:09:30] microtasks drain before timers; each queue is FIFO\n[05:09:31] submit the captured order with: trace <events>`,
      `[05:09:30] la capture de trace est planifiée par un timer après T1\n[05:09:30] les réactions Promise et queueMicrotask utilisent la file des microtasks\n[05:09:30] les microtasks sont vidées avant les timers; chaque file est FIFO\n[05:09:31] soumettre l'ordre capturé avec : trace <événements>`
    )
  }
};

const state = {
  stage: 0,
  cwd: "/",
  history: [],
  historyIndex: 0,
  validatorFixed: false,
  ending: null
};

const output = document.getElementById("output");
const commandInput = document.getElementById("command-input");
const commandForm = document.getElementById("command-form");
const rulesModal = document.getElementById("rules-modal");

function currentCopy() {
  return COPY[language.current];
}

function t(key, values = {}) {
  const template = currentCopy().messages[key] ?? COPY.en.messages[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_match, name) => String(values[name] ?? ""));
}

function fileContent(entry) {
  if (typeof entry.content === "string") return entry.content;
  return entry.content[language.current] || entry.content.en;
}

function appendOutput(text, kind = "system") {
  const block = document.createElement(kind === "code" ? "pre" : "div");
  block.className = `message message-${kind}`;
  block.textContent = String(text);
  output.appendChild(block);
  output.scrollTop = output.scrollHeight;
  while (output.children.length > 240) output.removeChild(output.firstChild);
  return block;
}

function printWelcome() {
  appendOutput(t("welcomeBanner"), "success");
  appendOutput(t("welcomeBody"), "system");
}

function renderInterface() {
  const { ui, objectives, phases, messages } = currentCopy();
  const objective = objectives[state.stage];
  const complete = state.stage >= 4;
  document.getElementById("objective-title").textContent = objective.title;
  document.getElementById("objective-copy").textContent = objective.copy;
  const terminalObjective = document.getElementById("terminal-objective");
  terminalObjective.textContent = objective.title;
  terminalObjective.title = `${ui.currentObjective}: ${objective.title}`;
  document.getElementById("objective-count").textContent = complete ? ui.completeCount : ui.stepCount.replace("{step}", String(state.stage + 1));
  document.getElementById("level-chip").textContent = `${ui.access} ${state.stage} / 4`;
  document.getElementById("current-path").textContent = state.cwd;
  document.getElementById("sidebar-path").textContent = state.cwd;
  document.getElementById("identity-value").textContent = state.stage > 0 ? ui.operator : ui.visitor;

  const track = document.getElementById("progress-track");
  track.setAttribute("aria-label", ui.progressAria);
  Array.from(track.children).forEach((segment, index) => {
    segment.className = index < state.stage ? "done" : index === state.stage && !complete ? "current" : "";
  });

  const status = document.getElementById("session-status");
  const systemState = document.getElementById("system-state");
  if (state.ending) {
    status.classList.add("is-finished");
    status.innerHTML = `<span class="live-pip"></span> ${ui.finished}`;
    systemState.textContent = ui.finished;
  } else {
    status.classList.remove("is-finished");
    status.innerHTML = `<span class="live-pip"></span> ${ui.active}`;
    systemState.textContent = ui.localSimulation;
  }
}

function applyLanguage() {
  const { ui } = currentCopy();
  document.documentElement.lang = language.current;
  document.title = ui.documentTitle;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const value = ui[element.dataset.i18n];
    if (value === undefined) return;
    if (element.dataset.i18nMode === "html") element.innerHTML = value;
    else element.textContent = value;
  });

  commandInput.placeholder = ui.commandPlaceholder;
  commandInput.setAttribute("aria-label", ui.commandAria);
  document.getElementById("sidebar").setAttribute("aria-label", ui.sidebarAria);
  document.getElementById("terminal-card").setAttribute("aria-label", ui.terminalAria);
  document.getElementById("shell-description").textContent = ui.shellDescription;

  const targetLanguage = language.current === "en" ? "fr" : "en";
  const targetLabel = targetLanguage.toUpperCase();
  [document.getElementById("language-toggle"), document.getElementById("modal-language-toggle")].forEach(button => {
    button.textContent = targetLabel;
    button.setAttribute("aria-label", ui.switchLanguage);
    button.setAttribute("title", ui.switchLanguage);
    button.setAttribute("aria-pressed", String(language.current === "fr"));
  });
  renderInterface();
}

function toggleLanguage() {
  language.current = language.current === "en" ? "fr" : "en";
  applyLanguage();
  // Before the first command, reprint the welcome so the opening is entirely in the selected language.
  if (state.history.length === 0 && state.stage === 0) {
    output.replaceChildren();
    printWelcome();
  } else {
    appendOutput(t("languageChanged"), "muted");
  }
}

function normalisePath(target) {
  const raw = String(target || ".").trim();
  const parts = raw.startsWith("/") ? [] : state.cwd.split("/").filter(Boolean);
  for (const piece of raw.split("/")) {
    if (!piece || piece === ".") continue;
    if (piece === "..") parts.pop();
    else parts.push(piece);
  }
  return "/" + parts.join("/");
}

function stripQuotes(value) {
  return String(value || "").replace(/^(["'])(.*)\1$/, "$2");
}

function parseTokens(line) {
  const tokens = [];
  String(line).replace(/"([^"]*)"|'([^']*)'|(\S+)/g, (_match, doubleQuoted, singleQuoted, plain) => {
    tokens.push(doubleQuoted !== undefined ? doubleQuoted : singleQuoted !== undefined ? singleQuoted : plain);
    return _match;
  });
  return tokens;
}

function showHelp() {
  appendOutput(t("help"), "system");
}

function showStatus() {
  const phase = currentCopy().phases[state.stage];
  const validator = state.validatorFixed ? t("patched") : t("intact");
  appendOutput(t("status", {
    checkpoint: Math.min(state.stage, 4),
    phase,
    cwd: state.cwd,
    validator
  }), state.ending ? "success" : "system");
}

function listDirectory(path) {
  const target = normalisePath(path || state.cwd);
  const entry = virtualFS[target];
  if (!entry || entry.type !== "dir") {
    appendOutput(t("lsMissing", { path: target }), "error");
    return;
  }
  const contents = entry.children.length ? entry.children.map(name => `  ${name}`).join("\n") : t("emptyDirectory");
  appendOutput(t("directoryContent", { path: target, contents }), "system");
}

function catFile(path) {
  const target = normalisePath(stripQuotes(path));
  const entry = virtualFS[target];
  if (!entry) {
    appendOutput(t("catMissing", { path: target }), "error");
    return;
  }
  if (entry.type === "dir") {
    appendOutput(t("catDirectory", { path: target }), "warning");
    return;
  }
  appendOutput(fileContent(entry), entry.type === "code" ? "code" : "system");
}

function grepFiles(needle, path) {
  if (!needle) {
    appendOutput(t("grepUsage"), "warning");
    return;
  }
  const query = stripQuotes(needle).toLowerCase();
  const rootPath = path ? normalisePath(path) : "/";
  const matches = [];
  for (const [filePath, entry] of Object.entries(virtualFS)) {
    if (entry.type === "dir") continue;
    if (rootPath !== "/" && filePath !== rootPath && !filePath.startsWith(rootPath.replace(/\/$/, "") + "/")) continue;
    fileContent(entry).split("\n").forEach((line, index) => {
      if (line.toLowerCase().includes(query)) matches.push(`${filePath}:${index + 1}: ${line}`);
    });
  }
  appendOutput(matches.length ? matches.join("\n") : t("grepNoMatch", { needle }), matches.length ? "system" : "muted");
}

function findPaths(fragment) {
  if (!fragment) {
    appendOutput(t("findUsage"), "warning");
    return;
  }
  const query = stripQuotes(fragment).toLowerCase();
  const matches = Object.keys(virtualFS).filter(path => path.toLowerCase().includes(query));
  appendOutput(matches.length ? matches.join("\n") : t("findNoMatch", { fragment }), matches.length ? "system" : "muted");
}

function decodeText(args) {
  const mode = (args[0] || "").toLowerCase();
  const payload = args.slice(1).join(" ").trim();
  if (!mode || !payload) {
    appendOutput(t("decodeUsage"), "warning");
    return;
  }
  try {
    if (mode === "hex") {
      const compact = payload.replace(/0x/gi, "").replace(/[\s,:-]/g, "");
      if (!compact || compact.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(compact)) throw new Error("invalid hexadecimal format");
      const decoded = compact.match(/.{2}/g).map(pair => String.fromCharCode(parseInt(pair, 16))).join("");
      appendOutput(t("decodeHex", { value: decoded }), "success");
      return;
    }
    if (mode === "rot13") {
      const decoded = payload.replace(/[a-z]/gi, char => String.fromCharCode((char <= "Z" ? 65 : 97) + (char.charCodeAt(0) - (char <= "Z" ? 65 : 97) + 13) % 26));
      appendOutput(t("decodeRot13", { value: decoded }), "success");
      return;
    }
    if (mode === "base64" || mode === "b64") {
      const binary = atob(payload);
      const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
      appendOutput(t("decodeBase64", { value: new TextDecoder().decode(bytes) }), "success");
      return;
    }
    appendOutput(t("decodeUnknown", { mode }), "error");
  } catch (error) {
    appendOutput(t("decodeError", { error: error.message }), "error");
  }
}

function showHint(level) {
  const requested = Number(level || 1);
  if (!Number.isInteger(requested) || requested < 1 || requested > 3) {
    appendOutput(t("hintUsage"), "warning");
    return;
  }
  appendOutput(t("hint", { number: requested, value: currentCopy().hints[state.stage][requested - 1] }), "warning");
}

function advanceStage(nextStage, successText) {
  state.stage = nextStage;
  renderInterface();
  appendOutput(successText, "success");
  if (nextStage < 4) {
    appendOutput(t("checkpointAdvance", { number: nextStage, title: currentCopy().objectives[nextStage].title }), "muted");
  } else {
    appendOutput(t("allCheckpoints"), "success");
  }
}

function unlock(value) {
  const key = String(value || "").trim().toLowerCase();
  if (state.stage === 0) {
    if (key === "root-7") advanceStage(1, t("authAccepted"));
    else appendOutput(t("authRejected"), "error");
    return;
  }
  if (state.stage === 1) {
    if (!state.validatorFixed) {
      appendOutput(t("authFixFirst"), "warning");
      return;
    }
    if (key === "ghc-2") advanceStage(2, t("tokenAccepted"));
    else appendOutput(t("tokenRejected"), "error");
    return;
  }
  appendOutput(t("noKeyGate"), "muted");
}

function patchValidator(rawCommand) {
  if (state.stage !== 1) {
    appendOutput(t("noValidator"), "warning");
    return;
  }
  if (state.validatorFixed) {
    appendOutput(t("validatorAlreadyFixed"), "success");
    return;
  }
  const expression = rawCommand.replace(/^\s*fix\s+validator\s*/i, "").trim();
  if (!expression) {
    appendOutput(t("patchUsage"), "warning");
    return;
  }
  const compact = expression.toLowerCase().replace(/\s+/g, "");
  const safeMap = compact.includes("map(") && compact.includes("=>") && compact.includes("parseint(") && /parseint\([^,]+,10\)/.test(compact) && !compact.includes("map(parseint)");
  if (!safeMap) {
    appendOutput(t("patchRejected"), "error");
    return;
  }
  state.validatorFixed = true;
  appendOutput(t("patchAccepted", { expression }), "success");
  renderInterface();
}

function seal(value) {
  if (state.stage !== 2) {
    appendOutput(t("checksumInactive"), "warning");
    return;
  }
  const candidate = String(value || "").trim().toLowerCase().replace(/^0x/, "");
  if (candidate === "cc" || candidate === "204") advanceStage(3, t("checksumAccepted"));
  else appendOutput(t("checksumRejected"), "error");
}

function submitTrace(value) {
  if (state.stage !== 3) {
    appendOutput(t("traceInactive"), "warning");
    return;
  }
  const candidate = String(value || "").toUpperCase().replace(/[\s,>→]+/g, "");
  if (candidate === "P1P2MT1") advanceStage(4, t("traceAccepted"));
  else appendOutput(t("traceRejected"), "error");
}

function finishSession(mode) {
  if (state.stage < 4) {
    appendOutput(t("launchIncomplete"), "warning");
    return;
  }
  if (state.ending) {
    const endingName = state.ending === "release" ? "OPEN CIRCUIT" : "QUIET MODE";
    appendOutput(t("sessionFinished", { ending: endingName }), "muted");
    return;
  }
  if (mode === "--release") {
    state.ending = "release";
    renderInterface();
    appendOutput(t("releaseEnding"), "success");
  } else if (mode === "--contain") {
    state.ending = "contain";
    renderInterface();
    appendOutput(t("containEnding"), "success");
  } else {
    appendOutput(t("launchUsage"), "warning");
  }
}

function resetGame() {
  state.stage = 0;
  state.cwd = "/";
  state.history = [];
  state.historyIndex = 0;
  state.validatorFixed = false;
  state.ending = null;
  output.replaceChildren();
  renderInterface();
  printWelcome();
  commandInput.value = "";
  commandInput.focus();
}

function promptText() {
  return `operator@ghc:${state.cwd}$`;
}

function execute(rawCommand, source = "terminal") {
  const raw = String(rawCommand ?? "").trim();
  if (!raw) return false;

  const commandLine = document.createElement("div");
  commandLine.className = "message message-command";
  const prompt = document.createElement("span");
  prompt.className = "command-prompt";
  prompt.textContent = `${promptText()} `;
  commandLine.appendChild(prompt);
  commandLine.appendChild(document.createTextNode(raw));
  if (source === "devtools") {
    const origin = document.createElement("span");
    origin.className = "message-muted";
    origin.textContent = "  [F12]";
    commandLine.appendChild(origin);
  }
  output.appendChild(commandLine);
  output.scrollTop = output.scrollHeight;

  state.history.push(raw);
  state.historyIndex = state.history.length;
  const tokens = parseTokens(raw);
  const command = (tokens.shift() || "").toLowerCase();
  const args = tokens;

  switch (command) {
    case "help":
    case "man":
      showHelp();
      break;
    case "start":
      appendOutput(t("mission"), "system");
      break;
    case "status":
    case "admin":
    case "level":
      showStatus();
      break;
    case "whoami":
      appendOutput(state.stage > 0 ? t("identityOperator") : t("identityGuest"), "system");
      break;
    case "pwd":
      appendOutput(state.cwd, "system");
      break;
    case "ls": {
      const target = args.find(argument => !argument.startsWith("-")) || state.cwd;
      listDirectory(target);
      break;
    }
    case "cd": {
      const target = args[0] || "/";
      const path = normalisePath(stripQuotes(target));
      if (virtualFS[path] && virtualFS[path].type === "dir") {
        state.cwd = path;
        renderInterface();
        appendOutput(t("cdSuccess", { path: state.cwd }), "success");
      } else {
        appendOutput(t("cdMissing", { path }), "error");
      }
      break;
    }
    case "cat":
      if (!args.length) appendOutput(t("catUsage"), "warning");
      else catFile(args[0]);
      break;
    case "grep":
      if (!args.length) appendOutput(t("grepUsage"), "warning");
      else grepFiles(args[0], args[1]);
      break;
    case "find":
      findPaths(args.join(" "));
      break;
    case "decode":
      decodeText(args);
      break;
    case "hint":
      showHint(args[0]);
      break;
    case "unlock":
      if (!args.length) appendOutput(t("unlockUsage"), "warning");
      else unlock(args.join(" "));
      break;
    case "fix":
      if ((args[0] || "").toLowerCase() !== "validator") appendOutput(t("fixUsage"), "warning");
      else patchValidator(raw);
      break;
    case "seal":
      if (!args.length) appendOutput("Usage: seal <hex>", "warning");
      else seal(args[0]);
      break;
    case "trace":
      if (!args.length) appendOutput("Usage: trace <events>", "warning");
      else submitTrace(args.join(""));
      break;
    case "launch":
      finishSession((args[0] || "").toLowerCase());
      break;
    case "history":
      appendOutput(state.history.map((entry, index) => `${String(index + 1).padStart(2, " ")}  ${entry}`).join("\n") || t("historyEmpty"), "system");
      break;
    case "clear":
      output.replaceChildren();
      appendOutput(t("clear"), "muted");
      break;
    case "restart":
      resetGame();
      break;
    case "sudo":
      appendOutput(t("sudo"), "warning");
      break;
    case "rm":
    case "format":
    case "shutdown":
      appendOutput(t("readOnly"), "warning");
      break;
    default:
      appendOutput(t("unknownCommand", { command }), "error");
  }

  renderInterface();
  return true;
}

commandForm.addEventListener("submit", event => {
  event.preventDefault();
  const value = commandInput.value;
  commandInput.value = "";
  execute(value);
  commandInput.focus();
});

commandInput.addEventListener("keydown", event => {
  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (state.history.length) {
      state.historyIndex = Math.max(0, state.historyIndex - 1);
      commandInput.value = state.history[state.historyIndex] || "";
    }
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (state.historyIndex < state.history.length - 1) {
      state.historyIndex += 1;
      commandInput.value = state.history[state.historyIndex] || "";
    } else {
      state.historyIndex = state.history.length;
      commandInput.value = "";
    }
  } else if (event.key === "Tab") {
    event.preventDefault();
    const commandNames = ["help", "start", "status", "ls", "cd", "cat", "grep", "find", "decode", "hint", "unlock", "fix", "seal", "trace", "launch", "history", "clear", "restart", "whoami", "pwd"];
    const current = commandInput.value.trim().toLowerCase();
    if (!current.includes(" ")) {
      const matches = commandNames.filter(name => name.startsWith(current));
      if (matches.length) commandInput.value = matches[0];
    }
  }
});

document.getElementById("start-game").addEventListener("click", () => {
  rulesModal.hidden = true;
  commandInput.focus();
});

function openRules() {
  rulesModal.hidden = false;
  document.getElementById("start-game").focus();
}
document.getElementById("open-rules").addEventListener("click", openRules);
document.getElementById("terminal-rules").addEventListener("click", openRules);
document.getElementById("restart-button").addEventListener("click", resetGame);
document.getElementById("language-toggle").addEventListener("click", toggleLanguage);
document.getElementById("modal-language-toggle").addEventListener("click", toggleLanguage);

rulesModal.addEventListener("click", event => {
  if (event.target === rulesModal && !state.stage && !state.history.length) {
    rulesModal.hidden = true;
    commandInput.focus();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !rulesModal.hidden) {
    rulesModal.hidden = true;
    commandInput.focus();
  }
});

// Bridge for F12 > Console. Example: GHC.run("cat /src/boot/auth.js")
Object.defineProperty(window, "GHC", {
  value: Object.freeze({
    run(command) {
      if (typeof command !== "string") {
        console.warn(language.current === "fr" ? "GHC.run attend une chaîne, par exemple GHC.run('help')." : "GHC.run expects a string, e.g. GHC.run('help').");
        return false;
      }
      return execute(command, "devtools");
    }
  }),
  configurable: false,
  enumerable: true,
  writable: false
});

applyLanguage();
printWelcome();
