(function (lib, img, cjs) {
	var p;
	lib.properties = {
		width: 1280,
		height: 720,
		fps: 60,
		color: "#010D00",
		manifest: []
	};

	(lib.dvdLogo = function () {
		this.initialize();
		this.shape = new cjs.Shape();
		this.shape.graphics.f("#FFFFFF").s().p("AHIDyIAAgWIgBAAIgIAWIgDAAIgJgWIAAAWIgEAAIAAgbIAHAAIAIAVIAHgVIAHAAIAAAbgAGdDyIAAgXIgIAAIAAgEIAUAAIAAAEIgIAAIAAAXgAmDDTQiVgVAAgfQAAgeCVgWQCTgVDQAAIhgkNIgFAAIAFAVQADAKABAWIgBAMQgDAQgHAQQgXAyg5AbQg1AXhJAIIinADIAsi7IBoAAIgdCDIAYAAQAdgCAYgHQBOgVADg/QACgog+gNQgTgFgYgBIh8AAIAOg6IGKAAIA3CwICHiwIDlAAIAqAFQAwAJAhAUQAeASALAfQAFAQgBAMIgBAMQgEAQgHAQQgXAyg5AbQg1AXhJAIIimADIAri7IBpAAIgeCDIAYAAQAdgCAYgHQBPgVADg/QACgog/gNQgTgFgYgBIh8AAIjqENIADAAQDRAACUAVQCVAWAAAeQAAAfiVAVQiUAVjRAAQjSAAiUgVgACzCDQgSAMAAAQQAAATARAMQAQAMAaAAQAZAAARgMQARgMAAgTQAAgQgSgMQgRgLgYABQgYgBgRALgAAxDHIA8AAIAAgQIghAAIAAgOIAfAAIAAgRIgfAAIAAgMIAhAAIAAgRIg8AAgAhgDHIAnAAQAXAAAQgLQAPgLAAgQQAAgPgPgMQgQgLgXAAIgnAAgAi2DHIAcAAIAAhMIgcAAgAkoDHIAVAAIAuhMIgeAAIgaAuIgZguIgfAAgADHCwQgJgHAAgKQAAgHAJgGQAJgGAMAAQAMAAAJAGQAJAGAAAHQAAAKgJAHQgJAGgMABQgNgBgIgGgAhEC3IAAgrIAGAAQAOAAAIAGQAJAFAAAKQAAALgKAFQgIAGgNAAg");
		this.shape.setTransform(53.8, 24.3);
		this.addChild(this.shape);
	}).prototype = p = new cjs.Container();
	p.nominalBounds = new cjs.Rectangle(0, 0, 107.5, 48.5);

	(lib.dvdSim = function (mode, startPosition, loop) {
		this.initialize(mode, startPosition, loop, {});

		this.frame_0 = function () {

			var hitCounter = 0;
			var cornerHit = 0;

			var halfWidth = 107 / 2;
			var halfHeight = 48 / 2;

			var randomX = Math.floor((Math.random() * (stage.canvas.width - halfWidth)) + halfWidth);
			var randomY = Math.floor((Math.random() * (stage.canvas.height - halfHeight)) + halfHeight);

			var loopLength = "Not yet calculated";
			var showStats = true;

			this.movieClip_1.x = randomX;
			this.movieClip_1.y = randomY;

			this.compText.text = "";

			var speed = 60;
			var vx = speed;
			var vy = speed;

			var lastTime = performance.now();

			createjs.Ticker.timingMode = createjs.Ticker.RAF;
			createjs.Ticker.framerate = 60;

			createjs.Ticker.addEventListener("tick", function () {

				var now = performance.now();
				var delta = (now - lastTime) / 1000;
				lastTime = now;

				this.movieClip_1.x += vx * delta;
				this.movieClip_1.y += vy * delta;

				var hitX = false;
				var hitY = false;

				if (this.movieClip_1.x + halfWidth >= stage.canvas.width) {
					this.movieClip_1.x = stage.canvas.width - halfWidth;
					vx *= -1;
					hitX = true;
				}

				if (this.movieClip_1.x - halfWidth <= 0) {
					this.movieClip_1.x = halfWidth;
					vx *= -1;
					hitX = true;
				}

				if (this.movieClip_1.y + halfHeight >= stage.canvas.height) {
					this.movieClip_1.y = stage.canvas.height - halfHeight;
					vy *= -1;
					hitY = true;
				}

				if (this.movieClip_1.y - halfHeight <= 0) {
					this.movieClip_1.y = halfHeight;
					vy *= -1;
					hitY = true;
				}

				if (hitX || hitY) {
					++hitCounter;
				}

				if (hitX && hitY) {
					++cornerHit;
				}

				if (showStats == true) {
					this.statBox.text =
						"STATS\nWall Hits: " + hitCounter +
						"\nCorner Hits: " + cornerHit +
						"\nLoop Length: " + loopLength +
						"\nLevel of boredom: Growing";
					this.statBox.visible = true;
				} else {
					this.statBox.visible = false;
				}

				stage.update();

			}.bind(this));

			this.movieClip_1.addEventListener("click", function () {
				showStats = !showStats;
			});
		};

		this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

		const canvas = document.getElementById("canvas");
		const stage = new createjs.Stage(canvas);
		stage.snapToPixelEnabled = false;

		function setCanvasSize() {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		}

		setCanvasSize();

		this.statBox = new cjs.Text("\n\n\n\n", "12px 'Verdana'", "#FFFFFF");
		this.statBox.lineHeight = 20;
		this.statBox.lineWidth = 336;

		this.compText = new cjs.Text("", "bold 12px 'Verdana'", "#FFFFFF");
		this.compText.textAlign = "center";
		this.compText.lineHeight = 22;
		this.compText.lineWidth = 715;

		function updateTextPositions() {
			setCanvasSize();
			this.statBox.setTransform(5, canvas.height - this.statBox.getMeasuredHeight() - 5);
			this.compText.setTransform(canvas.width / 2, canvas.height * 0.2);
			stage.update();
		}

		window.addEventListener("resize", updateTextPositions.bind(this));
		updateTextPositions.call(this);

		stage.addChild(this.statBox);
		stage.addChild(this.compText);
		stage.update();

		this.timeline.addTween(cjs.Tween.get({}).to({ state: [{ t: this.compText }, { t: this.statBox }] }).wait(1));

		this.movieClip_1 = new lib.dvdLogo();
		this.movieClip_1.setTransform(61, 37.4, 1, 1, 0, 0, 0, 53.8, 24.2);
		this.movieClip_1.shadow = new cjs.Shadow("rgba(255,255,255,1)", 0, 0, 5);

		this.timeline.addTween(cjs.Tween.get(this.movieClip_1).wait(1));

	}).prototype = p = new cjs.MovieClip();
	p.nominalBounds = new cjs.Rectangle(360, 280.2, 719, 526.9);

})(lib = lib || {}, images = images || {}, createjs = createjs || {});
var lib, images, createjs;