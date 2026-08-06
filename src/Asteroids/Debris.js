class Debris{

	constructor(x,y,speed,direction,size,picture){
		this.x=x;
        this.y=y;
        this.vx=speed*Math.cos(direction);
        this.vy=speed*Math.sin(direction);
        this.size=size;
        this.picture = picture;

        this.ticksLived = 0;
        this.lifespan = 15;
        this.opacity = 1;

        this.angle = MyMath.random(0,Math.PI*2);
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Projectile']);
        this.world.addEventListener(this,'tick',this.tick);
	}
    doOnDelete(){
    }

    tick(){
        this.ticksLived++;
        this.opacity = 1-this.ticksLived/this.lifespan;
        if(this.ticksLived>this.lifespan){
            this.world.delete(this);
            return;
        }
        this.x += this.vx;
        this.y += this.vy;
    }


	drawCanvas(ctx){
        ctx.save(); 
        ctx.globalAlpha = this.opacity; 
        Images.drawRotated(this.picture,this.x,this.y,this.size,this.size,this.angle,ctx);
        ctx.restore(); 
	}

    toString(){
        return "Debris";
    }

}