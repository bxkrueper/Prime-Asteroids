class Asteroid{

	constructor(x,y,vx,vy,number,radius,hp,picture,angle,angularVelocity){
		this.x=x;
        this.y=y;
        this.vx=vx;
        this.vy=vy;
        this.number=number;
        this.radius=radius;
        this.hp=hp;
        this.picture = picture;
        this.angle=angle;
        this.angularVelocity=angularVelocity;

        this._timeSinceDamage = 100000;

        this.factors = MyMath.allFactors(number);
        this.factors.pop();
        this.factors.shift();
        this.isPrime = this.factors.length===0;
        
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Asteroid']);
        this.world.addEventListener(this,'tick',this.tick);
        // this.world.addEventListener(this,'doOnWorldViewSet',this.recalculate);
        // this.world.addEventListener(this,'mouseButtonDown',this.mouseButtonDown);
        // this.world.addEventListener(this,'mouseMoved',this.mouseMoved);
        // this.world.addEventListener(this,'resize_canvas',this.resize_canvas);

        CollisionChecker.addAsteroid(this);

	}
    doOnDelete(){
        CollisionChecker.removeAsteroid(this);
    }

    get direction(){
        return MyMath.findAngleTo(this.vx,this.vy);
    }

    get speed(){
        return Math.hypot(this.vx,this.vy);
    }

    contains(x,y){
        return Math.hypot(this.x-x,this.y-y)<this.radius;
    }

    tick(){
        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.angularVelocity;

        this._timeSinceDamage += 1;

        if(this.outOfBounds()){
            this.world.delete(this);
        }
    }

    damage(amount){
        this.hp -= amount;
        this._timeSinceDamage = 0;
        if(this.hp<=0){
            this.hp=0;
            this.hpDepleted();
        }
    }
    hpDepleted(){
        if(this.isPrime){
            this.world.delete(this);
        }else{
            let breakUpNumbers = this.getBreakUpNumbers(this.number,this.factors);
            this.world.delete(this);
            this.spawnChildAsteroids(breakUpNumbers);
            // this.world.add(new Asteroid(this.x,this.y,1,1,1,20,2));
            // this.world.add(new Asteroid(this.x+10,this.y+6,1,1,1,20,2));
        }
        
    }
    getBreakUpNumbers(number,factors){
        let randomIndex = Math.floor(Math.random()*factors.length);
        let factor = factors[randomIndex];
        let otherFactor = number/factor;
        return [factor,otherFactor];
    }
    spawnChildAsteroids(breakUpNumbers){
        let childAsteroids = [];
        for(let i=0;i<breakUpNumbers.length;i++){
            let number = breakUpNumbers[i];
            let asteriod = AsteroidFactory.fromNumber(number,this.x,this.y,this.vx,this.vy);
            childAsteroids.push(asteriod);
            this.world.add(asteriod);
        }
        //split up
        let direction = this.direction;
        let speed = this.speed;
        let speed1 = this.speed + MyMath.random(-1,1);
        let speed2 = this.speed + MyMath.random(-1,1);
        let direction1 = this.direction + MyMath.random(-0.5,0.5);
        let direction2 = this.direction + MyMath.random(-0.5,0.5);
        childAsteroids[0].vx = speed1*Math.cos(direction1); childAsteroids[0].vy = speed1*Math.sin(direction1);
        childAsteroids[1].vx = speed2*Math.cos(direction2); childAsteroids[1].vy = speed2*Math.sin(direction2);
        childAsteroids[0].x += childAsteroids[0].vx*10; childAsteroids[0].y += childAsteroids[0].vy*10;//give a head start to separate quicker
        childAsteroids[1].x += childAsteroids[1].vx*10; childAsteroids[1].y += childAsteroids[1].vy*10;//give a head start to separate quicker
    }

	drawCanvas(ctx){
        // Images.draw(this.picture,this.x,this.y,this.radius,this.radius,ctx,this.world.camera);
        // ctx.drawImage(this.picture,this.x-this.radius,this.y-this.radius,this.radius*2,this.radius*2);
        Images.drawRotated(this.picture,this.x,this.y,this.radius*2,this.radius*2,this.angle,ctx);
        // ctx.fillStyle = 'red';
        // CtxAlgs.point(this.x,this.y,3,ctx);
        ctx.fillStyle = this.color;
        ctx.lineWidth = 1;
        if(this._timeSinceDamage===1){
            ctx.fillStyle = "rgba(255, 0, 0, 0.6)";
            CtxAlgs.point(this.x,this.y,this.radius,ctx);
        }
        // CtxAlgs.circle(this.x,this.y,this.radius,ctx);

        ctx.textBaseline = 'bottom';
        let textSize = this.radius/2;
        if(textSize<20) textSize=20; if(textSize>40) textSize=40;
        CtxAlgs.drawText(ctx,this.number.toString(),this.x,this.y,textSize,'Arial','white','center','center',undefined);

        
	}

    outOfBounds(){
        let camera = this.world.camera;
        return this.x+this.radius<-10 || this.x-this.radius>camera.canvasWidth+10 || this.y+this.radius<-10 || this.y-this.radius>camera.canvasHeight+10;
    }

    toString(){
        return "Asteroid. Num: " + this.number.toString();
    }
}