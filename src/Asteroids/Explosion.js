class Explosion{

	constructor(x,y,radius,damage){
		this.x=x;
        this.y=y;
        this.radius=radius;
        this.damage=damage;
	}

	//Override
	doOnAdd(){
		let explosionAnimation = AnimationFactory.explosion(this.x,this.y,this.radius,this.world.priorities['Explosion']);
        let explosionSound = Sounds.get("explosion.mp3");
        explosionSound.currentTime = 0;
        explosionSound.play();
        this.world.add(explosionAnimation);
        // this.world.addEventListener(this,'tick',this.tick);

        this.damageNearbyAsteroids();

        this.world.delete(this);
	}
    doOnDelete(){
    }

    damageNearbyAsteroids(){
        let asteroidsInRadius = CollisionChecker.findAsteroidsInRadius(this.x,this.y,this.radius);
        for(let i=0;i<asteroidsInRadius.length;i++){
            asteroidsInRadius[i].damage(this.damage);
        }
    }

    // tick(){
        
    // }

    toString(){
        return "Explosion";
    }

}