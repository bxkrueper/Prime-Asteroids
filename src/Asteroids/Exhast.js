class Exhast{

	constructor(x,y){
		this.x=x;
        this.y=y;
        
        this.picture = Images.get('cloud.png');
        this.startingSize = 10;
        this.size = this.startingSize;
        this.growthRate = 1.1;
        this.ticksLived = 0;
        this.lifespan = 15;
        this.opacity = 1;

        this.angle = MyMath.random(0,Math.PI*2);
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Debris']);
        this.world.addEventListener(this,'tick',this.tick);
	}
    doOnDelete(){
    }

    tick(){
        this.ticksLived++;
        this.opacity = 0.1*(1-this.ticksLived/this.lifespan);
        if(this.ticksLived>this.lifespan){
            this.world.delete(this);
            return;
        }
        this.size*=this.growthRate;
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