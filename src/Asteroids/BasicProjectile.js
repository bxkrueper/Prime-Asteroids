class BasicProjectile{
    static DEFAULT_SPEED = 25;
    static DEFAULT_SIZE = 10;
    static DEFAULT_EXPLOSION_SIZE = 40;
    static DEFAULT_EXPLOSION_DAMAGE = 40;

	constructor(x,y,vx,vy,size,explosionSize,explosionDamage){
		this.x=x;
        this.y=y;
        this.vx=vx;
        this.vy=vy;
        this.size=size;
        this.explosionSize = explosionSize;
        this.explosionDamage = explosionDamage;
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Projectile']);
        this.world.addEventListener(this,'tick',this.tick);
        // this.world.addEventListener(this,'doOnWorldViewSet',this.recalculate);
        // this.world.addEventListener(this,'mouseButtonDown',this.mouseButtonDown);
        // this.world.addEventListener(this,'mouseMoved',this.mouseMoved);
        // this.world.addEventListener(this,'resize_canvas',this.resize_canvas);

	}
    doOnDelete(){
    }

    tick(){
        this.x += this.vx;
        this.y += this.vy;

        let collidedObject = CollisionChecker.findAsteroidThatTouchesPoint(this.x,this.y);
        if(collidedObject!=null){
            this.world.delete(this);
            this.world.add(new Explosion(this.x,this.y,this.explosionSize,this.explosionDamage));
        }

        if(this.outOfBounds()){
            this.world.delete(this);
        }
    }

    outOfBounds(){
        let camera = this.world.camera;
        return this.x<-10 || this.x>camera.canvasWidth+10 || this.y<-10 || this.y>camera.canvasHeight+10;
    }

	drawCanvas(ctx){
        ctx.fillStyle = 'grey';
        CtxAlgs.point(this.x,this.y,this.size,ctx);
	}

    toString(){
        return "Basic Projectile";
    }

}