class _Images{

	static pathToImageFolder = "images/";/////have main class set this?
	// static pathToImageFolder = "../images/";/////have main class set this?
	static missingImageFileName = "MissingImage.jpg";

	constructor(){
		this._map = {};
	}

	//idea for images not loading right away: myImage.onload = function(ev){};

	//src is relative to the base directory for images (pathToImageFolder will be added before it)
	get(src){
		if(src in this._map){
            return this._map[src];
        }else{
            var myImage = Images.imageFromString(_Images.pathToImageFolder + src);
            this._map[src] = myImage;

            //////////path. inefficient??? to have this function for every image???
            myImage.onerror = function(){
            	return this.src = _Images.pathToImageFolder + _Images.missingImageFileName;
            }

            console.log('loaded image: ' + src);
            return myImage;
        }
	}

	drawRotated(image,centerX,centerY,width,height,rotateAmount,ctx){
		ctx.save();
		ctx.translate(centerX,centerY);
		ctx.rotate(rotateAmount);
		ctx.drawImage(image,-width/2,-height/2,width,height);
		ctx.restore();
	}

	//only for world coordinates
	//makes sure the image is drawn non-flipped, despite how the canvas may have been scaled
	draw(image,x,y,width,height,ctx,camera){
		ctx.save();

		ctx.translate(x,y);
		if(camera.pixelsPerUnitX<0){
			ctx.translate(width,0);
			ctx.scale(-1,1);
		}
		if(camera.pixelsPerUnitY<0){
			ctx.translate(0,height);
			ctx.scale(1,-1);
		}

		ctx.drawImage(image,0,0,width,height);

		ctx.restore();
	}
	drawCentered(image,x,y,width,height,ctx,camera){
		Images.draw(image,x-width/2,y-height/2,width,height,ctx,camera);
	}

	drawPossiblyFlipped(image,x,y,width,height,isFlippedX,isFlippedY,ctx){
		ctx.save();

		ctx.translate(x,y);
		if(isFlippedX){
			ctx.translate(width,0);
			ctx.scale(-1,1);
		}
		if(isFlippedY){
			ctx.translate(0,height);
			ctx.scale(1,-1);
		}

		ctx.drawImage(image,0,0,width,height);

		ctx.restore();
	}

	//loads and returns the image from the file
	// _read(completeSrc){
	// 	let image = new Image();
	// 	image.src = completeSrc;
	// 	return image;
	// }


	imageToString(image,width=image.width,height=image.height){
		// image.setAttribute('crossorigin', 'anonymous');
		let canvas = document.createElement('canvas');
		canvas.width = width;
		canvas.height = height;
		canvas.getContext('2d').drawImage(image, 0, 0,width,height);
		return canvas.toDataURL();//throws CORS exception if an image with a local file as the src was drawn on the canvas. (pasted images and images from save strings are ok)
	}
	canvasToString(canvas){
		return canvas.toDataURL();
	}

	//imageString: either a path to the image or the actual data
	imageFromString(imageString){
		let image = new Image();
		image.src = imageString;
		return image;
	}

	//makes a seperate image from something that normally draws itself to a part of a canvas
	//drawfunc: draws something within the cropRect
	//cropRect: {top:#,bottom:#,left:#,right:#}  the part of the canvas that the object expects to fill up
	imageFromDrawFunc(drawfunc,cropRect){
		let tempCanvas = document.createElement('canvas');
		tempCanvas.width = cropRect.right-cropRect.left;
		tempCanvas.height = cropRect.bottom-cropRect.top;                   
		let tempCtx = tempCanvas.getContext('2d');

		tempCtx.translate(-cropRect.left,-cropRect.top);
		drawfunc(tempCtx);

		return Images.ctxToImage(tempCtx);
	}

	ctxToImage(ctx){
		let imageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
		let image = new Image();
		image.src = ctx.canvas.toDataURL();
		return image;
	}
}

var Images = new _Images();/////global namespace