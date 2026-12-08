class AsteroidSpawnerManager{

	constructor(){
        this.namesToSpawners = {};

        this.manualSpawner = new ManualSpawner(); this.namesToSpawners[this.manualSpawner.name] = this.manualSpawner;
        this.sequentialSpawner = new SequentialSpawner(); this.namesToSpawners[this.sequentialSpawner.name] = this.sequentialSpawner;
        this.randomSequentialSpawner = new RandomSequentialSpawner(); this.namesToSpawners[this.randomSequentialSpawner.name] = this.randomSequentialSpawner;
        this.nullSpawner = new NullSpawner(); this.namesToSpawners[this.nullSpawner.name] = this.nullSpawner;
        AsteroidSpawnerManager.setSpeedFromSlider();

        this.currentSpawner = this.manualSpawner;
    }

    doOnAdd(){
        this.world.add(this.currentSpawner);
    }

    setSpawner(name){
        if(this.currentSpawner.name===name) return;

        this.world.delete(this.currentSpawner);
        this.currentSpawner = this.namesToSpawners[name];
        this.world.add(this.currentSpawner);
    }

    genericSpawn(asteroidNumber){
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

    static sliderToTicksToSpawn = {0:210,1:135,2:100,3:80,4:65,5:50,6:40};
    static setSpeedFromSlider(){
        let slider = document.getElementById('speed_slider');
        let value = slider.value;
        AsteroidSpawnerManager.ticksToSpawn = AsteroidSpawnerManager.sliderToTicksToSpawn[value];
    }
}





class ManualSpawner{
    constructor(){
        this.name = 'Manual';
    }

    doOnAdd(){
        document.getElementById('manual_options').hidden = false;
    }
    doOnDelete(){
        document.getElementById('manual_options').hidden = true;
    }

    spawnButtonClicked(){
        let asteroidNumber = document.getElementById('manual_asteroid_input').valueAsNumber;
        asteroidNumber = Math.floor(asteroidNumber);
        this.world.asteroidSpawnerManager.genericSpawn(asteroidNumber);
    }

    toString(){
        return this.name + " Spawner";
    }
}

class SequentialSpawner{
    constructor(){
        this.name = 'Sequential';
        this.tickNumber = 0;
        this.nextTickToSpawn = 10;
        this.asteroidNumber = 2;
    }

    //Override
    doOnAdd(){
        this.world.addEventListener(this,'tick',this.tick);
        document.getElementById('auto_options').hidden = false;
    }
    doOnDelete(){
        document.getElementById('auto_options').hidden = true;
    }

    tick(){
        if(this.tickNumber===this.nextTickToSpawn){
            this.spawnAsteroid(this.asteroidNumber);
            this.asteroidNumber++;
            this.nextTickToSpawn = this.getNextTickToSpawn(this.tickNumber);
        }
        

        this.tickNumber++;
    }

    getNextTickToSpawn(tickNumber){
        return tickNumber + AsteroidSpawnerManager.ticksToSpawn;
    }

    spawnAsteroid(asteroidNumber){
        this.world.asteroidSpawnerManager.genericSpawn(asteroidNumber);
    }

    toString(){
        return this.name + " Spawner";
    }
}

class RandomSequentialSpawner{
    constructor(){
        this.name = 'RandSequential';
        this.tickNumber = 0;
        this.nextTickToSpawn = 10;
        this.asteroidID = 0;
    }

    //Override
    doOnAdd(){
        this.world.addEventListener(this,'tick',this.tick);
        document.getElementById('auto_options').hidden = false;
    }
    doOnDelete(){
        document.getElementById('auto_options').hidden = true;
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
        return tickNumber + AsteroidSpawnerManager.ticksToSpawn;
    }

    spawnAsteroid(asteroidID){
        let asteroidNumber = this.getNumberFromAsteroidID(asteroidID);
        // let x = MyMath.random(50,this.world.camera.canvasWidth-50);
        // let y = -5;
        // let directionToLeftCorner = MyMath.findAngleFromTo(x,y,0,this.world.camera.canvasHeight);
        // let directionToRightCorner = MyMath.findAngleFromTo(x,y,this.world.camera.canvasWidth,this.world.camera.canvasHeight);
        // let direction = MyMath.random(directionToLeftCorner,directionToRightCorner);
        // let speed = MyMath.random(0.2,0.9);
        // let vx = speed*Math.cos(direction);
        // let vy = speed*Math.sin(direction);
        // let asteriod = AsteroidFactory.fromNumber(asteroidNumber,x,y,vx,vy);
        // this.world.add(asteriod);
        this.world.asteroidSpawnerManager.genericSpawn(asteroidNumber);
    }

    getNumberFromAsteroidID(asteroidID){
        let minNumber = 2;
        let maxNumber = Math.floor(Math.sqrt(asteroidID))+4;
        return MyMath.randomInt(minNumber,maxNumber);
    }

    toString(){
        return this.name + " Spawner";
    }
}

class NullSpawner{
    constructor(){
        this.name = 'Null';
    }

    toString(){
        return this.name + " Spawner";
    }
}