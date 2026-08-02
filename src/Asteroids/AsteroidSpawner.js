class AsteroidSpawner{

	constructor(){
        this.tickNumber = 0;
        this.nextTickToSpawn = 10;
        this.asteroidID = 0;
	}

	//Override
	doOnAdd(){
        this.world.addEventListener(this,'tick',this.tick);
	}

    tick(){
        if(this.tickNumber===this.nextTickToSpawn){
            this.spawnAsteroid(this.asteroidID);
            this.asteroidID++;
            this.nextTickToSpawn = this.getNextTickToSpawn(this.tickNumber);
        }
        

        this.tickNumber++;
    }

    getNextTickToSpawn(tickNumber){
        return tickNumber + 135;
    }

    spawnAsteroid(asteroidID){
        let asteroidNumber = this.getNumberFromAsteroidID(asteroidID);
        let x = MyMath.random(50,this.world.camera.canvasWidth-50);
        let y = -5;
        let directionToLeftCorner = MyMath.findAngleFromTo(x,y,0,this.world.camera.canvasHeight);
        let directionToRightCorner = MyMath.findAngleFromTo(x,y,this.world.camera.canvasWidth,this.world.camera.canvasHeight);
        let direction = MyMath.random(directionToLeftCorner,directionToRightCorner);
        let speed = MyMath.random(0.2,0.9);
        let vx = speed*Math.cos(direction);
        let vy = speed*Math.sin(direction);
        let asteriod = AsteroidFactory.fromNumber(asteroidNumber,x,y,vx,vy);
        this.world.add(asteriod);
    }

    getNumberFromAsteroidID(asteroidID){
        let minNumber = 2;
        let maxNumber = Math.floor(Math.sqrt(asteroidID))+4;
        return MyMath.randomInt(minNumber,maxNumber);
    }

    toString(){
        return "Asteroid Spawner";
    }

}