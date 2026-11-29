/* ideas
asteroids separate better
small fly off particles on break
impact when hit the ground
*/




class StageWorld extends World{
	constructor(){
		super();
		this._setPriorities();

		this.enableAnimation(30);

		this.debugMode = false;
		this.add(new DebugToggle('d',['Shift','Alt']));
		this.add(new DisplayUpdaterObject());

		this.addTimer('tick',1000/30);
		let self=this;
		this.addEventListener(this,'tick',function(){self.redraw()},Number.POSITIVE_INFINITY);

        this.background = new Background();
        this.add(this.background);
        // this.add(AsteroidFactory.fromNumber(1,100,100));
		// this.add(AsteroidFactory.fromNumber(2,780,890));
		// this.add(AsteroidFactory.fromNumber(3,300,100));
		this.add(AsteroidFactory.fromNumber(4,100,100));
		// this.add(AsteroidFactory.fromNumber(5,500,100));
		// this.add(AsteroidFactory.fromNumber(6,600,100));
		// this.add(AsteroidFactory.fromNumber(7,700,100));
		// this.add(AsteroidFactory.fromNumber(8,800,100));
		// this.add(AsteroidFactory.fromNumber(9,900,100));
		// this.add(AsteroidFactory.fromNumber(10,1000,100));
		// this.add(AsteroidFactory.fromNumber(20,1000,200));
		// this.add(AsteroidFactory.fromNumber(30,1000,300));
		// this.add(AsteroidFactory.fromNumber(40,1000,400));
		// this.add(AsteroidFactory.fromNumber(50,1000,500));
		this.add(AsteroidFactory.fromNumber(101,1000,600));
		this.add(AsteroidFactory.fromNumber(1993,1000,500));
		this.add(new Cannon());
		this.asteroidSpawnerManager = new AsteroidSpawnerManager();
		this.add(this.asteroidSpawnerManager);
	}


	//override
	generateCamera(){
		return new MoveZoomCamera(0,0,60,-60);
	}

	//override
	doOnWorldViewSet(){
		super.doOnWorldViewSet();
		this.redrawAfter('mouseButtonDown');
		this.redrawAfter('mouseButtonUp');
		this.redrawAfter('mouseMoved');
		// this.redrawAfter('keyDown');//don't need. keyInput always comes right after and it will trigger redraw
		this.redrawAfter('keyUp');
		this.redrawAfter('keyInput');
		this.redrawAfter('scroll');
		this.redrawAfter('windowFocused');
		this.redrawAfter('windowDeFocused');
	}

	//low/negative priorities get called first except for acceptMouseTarget method where it tries the hightest priority drawn objects first
	_setPriorities(){
		this.priorities['Background'] = -10000000000000;
		this.priorities['Projectile'] = -1;
		this.priorities['Asteroid'] = 0;
		this.priorities['Debris'] = 0.5;
		this.priorities['Cannon'] = 1;
		this.priorities['Explosion'] = 2;
	}

}