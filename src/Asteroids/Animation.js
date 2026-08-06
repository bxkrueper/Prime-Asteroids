class Animation{
    static loadedAnimations = {};

    //each animation should have frame files in images/folderName
    //inside folderName: folderName 1.png, folderName 2.png, folderName 3.png...  nothing else
	constructor(x,y,radius,folderName,numberOfFrames,drawPriority){
		this.x=x;
        this.y=y;
        this.radius=radius;
        this.folderName = folderName;
        this.numberOfFrames = numberOfFrames;
        this.drawPriority = drawPriority;
        
        if(Animation.loadImages[folderName]==null){
            Animation.loadImages(folderName);
            Animation.loadImages[folderName] = true;
        }

        this.frame = 0;
        this.currentImage = Images.get(folderName + '/' + folderName + ' 1.png');
	}

    static loadImages(folderName){
        for(let i=1;i<=this.numberOfFrames;i++){
            Images.get('Explosion/Explosion ' + i.toString() + '.png');
        }
    }

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.drawPriority);////
        this.world.addEventListener(this,'tick',this.tick);
	}
    doOnDelete(){
    }

    tick(){
        this.frame+=1;
        if(this.frame>this.numberOfFrames){
            this.world.delete(this);
            return;
        }

        this.currentImage = Images.get(this.folderName + '/' + this.folderName + ' ' + this.frame.toString() + '.png');
    }

	drawCanvas(ctx){
        // console.log('explosion frame: ' + this.frame);
        Images.drawCentered(this.currentImage,this.x,this.y,this.radius*2,this.radius*2,ctx,this.world.camera);
	}

    toString(){
        return this.folderName + 'Animation';
    }

}

class AnimationFactory{
    static explosion(x,y,radius,drawPriority){
        return new Animation(x,y,radius,'Explosion',14,drawPriority);
    }
}

// class ExplosionAnimation extends Animation{

// 	constructor(x,y,radius,drawPriority){
// 		super();
// 	}

//     toString(){
//         return "Explosion Animation";
//     }

// }