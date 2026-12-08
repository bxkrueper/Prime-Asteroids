class Background{

	constructor(){
		
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Background']);
	}

	drawCanvas(ctx){
        ctx.fillStyle = 'black';
        let camera = this.world.camera;
        ctx.fillRect(0,0,camera.canvasWidth,camera.canvasHeight);
		ctx.fillStyle = 'green';
		ctx.fillRect(0,camera.canvasHeight-20,camera.canvasWidth,camera.canvasHeight);
	}

	get groundY(){
		return this.world.camera.canvasHeight-20;
	}
	get bottom(){
		return this.world.camera.canvasHeight;
	}

}