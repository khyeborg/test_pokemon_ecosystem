// Queue image requests to avoid sending thousands at once.
// Keep p5.Image placeholders so existing Pokemon animation arrays still work.
var pokemonImageQueue = [];
var pokemonImagesLoaded = false;
var pokemonImageFailures = [];
var pokemonImageCompleted = 0;
var pokemonImageActive = 0;
var pokemonImageNext = 0;
var POKEMON_IMAGE_CONCURRENCY = 10;
var POKEMON_IMAGE_RETRIES = 5;
var pokemonImageQueueStarted = false;

function queuePokemonImage(path, onSuccess) {
    var placeholder = createImage(1, 1);
    pokemonImageQueue.push({path: path, image: placeholder, callback: onSuccess, tries: 0});
    return placeholder;
}

function startPokemonImageQueue() {
    if (pokemonImageQueueStarted) return;
    pokemonImageQueueStarted = true;
    pumpPokemonImageQueue();
}

function pumpPokemonImageQueue() {
    while (pokemonImageActive < POKEMON_IMAGE_CONCURRENCY && pokemonImageNext < pokemonImageQueue.length) {
        var task = pokemonImageQueue[pokemonImageNext++];
        pokemonImageActive++;
        downloadPokemonImage(task);
    }
    if (pokemonImageCompleted === pokemonImageQueue.length && pokemonImageActive === 0) {
        pokemonImagesLoaded = true;
        if (pokemonImageFailures.length) console.error('Images that could not be loaded:', pokemonImageFailures);
    }
}

function downloadPokemonImage(task) {
    var source = new Image();
    source.onload = function() {
        try {
            var target = task.image;
            target.resize(source.naturalWidth, source.naturalHeight);
            target.drawingContext.clearRect(0, 0, target.width, target.height);
            target.drawingContext.drawImage(source, 0, 0);
            if (task.callback) task.callback();
            finishPokemonImage(task, true);
        } catch (error) {
            console.error('Image decode/draw failed:', task.path, error);
            finishPokemonImage(task, false);
        }
    };
    source.onerror = function() {
        task.tries++;
        if (task.tries <= POKEMON_IMAGE_RETRIES) {
            // Retain this request's concurrency slot while waiting to retry.
            var delay = Math.min(30000, 1500 * Math.pow(2, task.tries - 1)) + Math.random() * 1000;
            setTimeout(function() { downloadPokemonImage(task); }, delay);
        } else {
            finishPokemonImage(task, false);
        }
    };
    source.src = task.path;
}

function finishPokemonImage(task, success) {
    if (!success) pokemonImageFailures.push(task.path);
    pokemonImageActive--;
    pokemonImageCompleted++;
    var bar = document.getElementById('progress_bar');
    if (bar) bar.style.width = Math.min(100, Math.round(100 * pokemonImageCompleted / Math.max(1, pokemonImageQueue.length))) + '%';
    pumpPokemonImageQueue();
}

var buildyourownFont, ecosystemFont, randomizedFont, lanturnFont, kingdomFont, mainmenuFont;

function preload() {
	backdrop = queuePokemonImage("images/sea6.png", updateCounter);
	messageBox = queuePokemonImage("images/messageBox.png", updateCounter);
	startScreenBackground = queuePokemonImage("images/start_screen/startScreenBackground1.jpeg", updateCounter);
	pokemonLogo = queuePokemonImage("images/start_screen/pokemonLogo.png", updateCounter);
	ecosystem = queuePokemonImage("images/start_screen/ecosystemLogo.png", updateCounter);
	buildyourownFont = queuePokemonImage("images/start_screen/buildyourownFont.png", updateCounter);
	ecosystemFont = queuePokemonImage("images/start_screen/ecosystemFont.png", updateCounter);
	randomizedFont = queuePokemonImage("images/start_screen/randomizedFont.png", updateCounter);
	lanturnFont = queuePokemonImage("images/start_screen/lanturnFont.png", updateCounter);
	kingdomFont = queuePokemonImage("images/start_screen/kingdomFont.png", updateCounter);
	mainmenuFont = queuePokemonImage("images/mainmenuFont.png", updateCounter);


	// menu bar
	/*tentacoolBar = queuePokemonImage("images/menu_bar/tentacool.png"); 
	chinchouBar = queuePokemonImage("images/menu_bar/chinchou.png"); 
	finneonBar = queuePokemonImage("images/menu_bar/finneon.png");  
	mantykeBar = queuePokemonImage("images/menu_bar/mantyke.png");  
	horseaBar = queuePokemonImage("images/menu_bar/horsea.png");  
	clamperlBar = queuePokemonImage("images/menu_bar/clamperl.png");  
	luvdiscBar = queuePokemonImage("images/menu_bar/luvdisc.png"); 
	shellderBar = queuePokemonImage("images/menu_bar/shellder.png"); 
	tynamoBar = queuePokemonImage("images/menu_bar/tynamo.png");*/

	/*for (var i = 1; i <= 60; i++) {
		// chinchou graphics
		tempLeft = queuePokemonImage("images/chinchou_left/chinchou_left" + i + ".png"); tempRight = queuePokemonImage("images/chinchou_right/chinchou_right" + i + ".png");
		chinchouLeft.push(tempLeft); chinchouRight.push(tempRight);

		// lanturn graphics
		tempLeft = queuePokemonImage("images/lanturn_left/lanturn_left" + i + ".png"); tempRight = queuePokemonImage("images/lanturn_right/lanturn_right" + i + ".png");
		lanturnLeft.push(tempLeft); lanturnRight.push(tempRight);
	}*/
	
	for (var i = 1; i <= 54; i++) {
		// clamperl graphics
		tempLeft = queuePokemonImage("images/clamperl_left/clamperl_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/clamperl_right/clamperl_right" + i + ".png", updateCounter);
		clamperlLeft.push(tempLeft); clamperlRight.push(tempRight);
	}
	for (var i = 1; i <= 59; i++) {
		// cloyster graphics
		tempLeft = queuePokemonImage("images/cloyster_left/cloyster_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/cloyster_right/cloyster_right" + i + ".png", updateCounter);
		cloysterLeft.push(tempLeft); cloysterRight.push(tempRight);

		// huntail graphics
		tempLeft = queuePokemonImage("images/huntail_left/huntail_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/huntail_right/huntail_right" + i + ".png", updateCounter);
		huntailLeft.push(tempLeft); huntailRight.push(tempRight);

		// eelektrik graphics
		tempLeft = queuePokemonImage("images/eelektrik_left/eelektrik_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/eelektrik_right/eelektrik_right" + i + ".png", updateCounter);
		eelektrikLeft.push(tempLeft); eelektrikRight.push(tempRight);

		// eelektross graphics
		tempLeft = queuePokemonImage("images/eelektross_left/eelektross_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/eelektross_right/eelektross_right" + i + ".png", updateCounter);
		eelektrossLeft.push(tempLeft); eelektrossRight.push(tempRight);

		// finneon graphics
		tempLeft = queuePokemonImage("images/finneon_left/finneon_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/finneon_right/finneon_right" + i + ".png", updateCounter);
		finneonLeft.push(tempLeft); finneonRight.push(tempRight);

		// lumineon graphics
		tempLeft = queuePokemonImage("images/lumineon_left/lumineon_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/lumineon_right/lumineon_right" + i + ".png", updateCounter);
		lumineonLeft.push(tempLeft); lumineonRight.push(tempRight);

		// luvdisc graphics
		tempLeft = queuePokemonImage("images/luvdisc_left/luvdisc_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/luvdisc_right/luvdisc_right" + i + ".png", updateCounter);
		luvdiscLeft.push(tempLeft); luvdiscRight.push(tempRight);
	}
	for (var i = 1; i <= 60; i++) {
		// tentacool graphics
		tempLeft = queuePokemonImage("images/tentacool_left/tentacool_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/tentacool_right/tentacool_right" + i + ".png", updateCounter);
		tentacoolLeft.push(tempLeft); tentacoolRight.push(tempRight);

		// chinchou graphics
		tempLeft = queuePokemonImage("images/chinchou_left/chinchou_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/chinchou_right/chinchou_right" + i + ".png", updateCounter);
		chinchouLeft.push(tempLeft); chinchouRight.push(tempRight);

		// lanturn graphics
		tempLeft = queuePokemonImage("images/lanturn_left/lanturn_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/lanturn_right/lanturn_right" + i + ".png", updateCounter);
		lanturnLeft.push(tempLeft); lanturnRight.push(tempRight);

		// horsea graphics
		tempLeft = queuePokemonImage("images/horsea_left/horsea_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/horsea_right/horsea_right" + i + ".png", updateCounter);
		horseaLeft.push(tempLeft); horseaRight.push(tempRight);

		// seadra graphics
		tempLeft = queuePokemonImage("images/seadra_left/seadra_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/seadra_right/seadra_right" + i + ".png", updateCounter);
		seadraLeft.push(tempLeft); seadraRight.push(tempRight);
	}
	for (var i = 1; i <= 69; i++) {
		// primal kyogre graphics
		tempLeft = queuePokemonImage("images/primalkyogre_left/primalkyogre_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/primalkyogre_right/primalkyogre_right" + i + ".png", updateCounter);
		primalkyogreLeft.push(tempLeft); primalkyogreRight.push(tempRight);
	}
	for (var i = 1; i <= 72; i++) {
		// kingdra graphics
		tempLeft = queuePokemonImage("images/kingdra_left/kingdra_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/kingdra_right/kingdra_right" + i + ".png", updateCounter);
		kingdraLeft.push(tempLeft); kingdraRight.push(tempRight);
	}
	for (var i = 1; i <= 75; i++) {
		// kyogre graphics
		tempLeft = queuePokemonImage("images/kyogre_left/kyogre_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/kyogre_right/kyogre_right" + i + ".png", updateCounter);
		kyogreLeft.push(tempLeft); kyogreRight.push(tempRight);
	}
	for (var i = 1; i <= 79; i++) {
		// gorebyss graphics
		tempLeft = queuePokemonImage("images/gorebyss_left/gorebyss_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/gorebyss_right/gorebyss_right" + i + ".png", updateCounter);
		gorebyssLeft.push(tempLeft); gorebyssRight.push(tempRight);

		// tynamo graphics
		tempLeft = queuePokemonImage("images/tynamo_left/tynamo_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/tynamo_right/tynamo_right" + i + ".png", updateCounter);
		tynamoLeft.push(tempLeft); tynamoRight.push(tempRight);

		// mantyke graphics
		tempLeft = queuePokemonImage("images/mantyke_left/mantyke_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/mantyke_right/mantyke_right" + i + ".png", updateCounter);
		mantykeLeft.push(tempLeft); mantykeRight.push(tempRight);
	}
	for (var i = 1; i <= 80; i++) {
		// tentacruel graphics
		tempLeft = queuePokemonImage("images/tentacruel_left/tentacruel_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/tentacruel_right/tentacruel_right" + i + ".png", updateCounter);
		tentacruelLeft.push(tempLeft); tentacruelRight.push(tempRight);

		// shellder graphics
		tempLeft = queuePokemonImage("images/shellder_left/shellder_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/shellder_right/shellder_right" + i + ".png", updateCounter);
		shellderLeft.push(tempLeft); shellderRight.push(tempRight);

		// mantine graphics
		tempLeft = queuePokemonImage("images/mantine_left/mantine_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/mantine_right/mantine_right" + i + ".png", updateCounter);
		mantineLeft.push(tempLeft); mantineRight.push(tempRight);
	}
	for (var i = 1; i <= 59; i++) {
		// haunter graphics
		tempLeft = queuePokemonImage("images/scary_pokemons/haunter_left/haunter_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/scary_pokemons/haunter_right/haunter_right" + i + ".png", updateCounter);
		haunterLeft.push(tempLeft); haunterRight.push(tempRight);

		// octillery graphics
		tempLeft = queuePokemonImage("images/feed_pokemons/octillery_left/octillery_left" + i + ".png", updateCounter);
		octilleryLeft.push(tempLeft);

		// duskull graphics
		tempLeft = queuePokemonImage("images/death_pokemons/duskull_left/duskull_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/death_pokemons/duskull_right/duskull_right" + i + ".png", updateCounter);
		duskullLeft.push(tempLeft); duskullRight.push(tempRight);

	}
	for (var i = 1; i <= 39; i++) {
		// gengar graphics
		tempLeft = queuePokemonImage("images/scary_pokemons/gengar_left/gengar_left" + i + ".png", updateCounter);
		gengarLeft.push(tempLeft);
	}
	for (var i = 1; i <= 60; i++) {
		// remoraid graphics
		tempLeft = queuePokemonImage("images/feed_pokemons/remoraid_left/remoraid_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/feed_pokemons/remoraid_right/remoraid_right" + i + ".png", updateCounter);
		remoraidLeft.push(tempLeft); remoraidRight.push(tempRight);
	}
	for (var i = 1; i <= 64; i++) {
		// gastly graphics
		tempLeft = queuePokemonImage("images/death_pokemons/gastly_left/gastly_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/death_pokemons/gastly_right/gastly_right" + i + ".png", updateCounter);
		gastlyLeft.push(tempLeft); gastlyRight.push(tempRight);
	}
	for (var i = 1; i <= 99; i++) {
		// phantump graphics
		tempLeft = queuePokemonImage("images/death_pokemons/phantump_left/phantump_left" + i + ".png", updateCounter); tempRight = queuePokemonImage("images/death_pokemons/phantump_right/phantump_right" + i + ".png", updateCounter);
		phantumpLeft.push(tempLeft); phantumpRight.push(tempRight);
	}

	// sounds
	seaMusic = loadSound("sounds/seaMusicMiddle.mp3");
	scaryMusic = loadSound("sounds/scaryMusicSoftSoftSoft.mp3");
	birthSound = loadSound("sounds/birthSoundJustRight.mp3");
	deathSound = loadSound("sounds/deathSoundSoftSoft.mp3");
	twinSound = loadSound("sounds/twinSound.mp3");
	existSound = loadSound("sounds/existSound.mp3");
	eatSound1 = loadSound("sounds/eatSound1.mp3");
	eatSound2 = loadSound("sounds/slurpSoundSoft.mp3");
	gengarSound = loadSound("sounds/gengar.mp3");
	shellderSound = loadSound("sounds/shellderSound.mp3");
	horseaSound = loadSound("sounds/horseaSound.mp3");
	tentacoolSound = loadSound("sounds/tentacoolSound.mp3");
	chinchouSound = loadSound("sounds/chinchouSound.mp3");
	clamperlSound = loadSound("sounds/clamperlSound.mp3");
	finneonSound = loadSound("sounds/finneonSound.mp3");
	mantykeSound = loadSound("sounds/mantykeSound.mp3");
	tynamoSound = loadSound("sounds/tynamoSound.mp3");
	remoraidSound = loadSound("sounds/remoraidSoundSoft.mp3");
	octillerySound = loadSound("sounds/octillerySoundSoft.mp3");
	octilleryFeedSound = loadSound("sounds/octilleryFeedSoundSoftSoft.mp3");
	startScreenMusic = loadSound("sounds/startScreenMusicSoft.mp3");
	clickSound = loadSound("sounds/clickSoundSoft.mp3");
	screamSound = loadSound("sounds/screamSound.mp3");
}












