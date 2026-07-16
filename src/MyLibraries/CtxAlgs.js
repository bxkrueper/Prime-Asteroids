class CtxAlgs{
	//color example: ctx.fillStyle = 'white';    "rgb(40,255,40)"     "rgba(240,0,0,0.5)"   "hsl(120,100%,50%)"  "hsla(120,100%,50%,0.3)"

	//font example: ctx.font = '12px Arial'
	//ctx.fillStyle = 'white';
	//text example: ctx.fillText(text,x,y);
	//ctx.textBaseline = '';    options: 'bottom': draw from the lowest part of g

	//draw line:   ctx.lineWidth = 2; ctx.strokeStyle = color; ctx.beginPath();   ctx.moveTo(xStart,yStart);   ctx.lineTo(xTip,yTip);   ctx.stroke();
	//draw rect: ctx.lineWidth = 2; ctx.strokeStyle = 'grey'; ctx.strokeRect(left,top,width,height);
	//fill shape: ctx.fillStyle = color;   ctx.beginPath();   ctx.fillRect(x, y, width, h);    ctx.arc(x,y,r, 0, 2 * Math.PI);   ctx.fill();
	//draw picture: ctx.drawImage(image, x, y, width, height);

	static drawLine(x1,y1,x2,y2,ctx){
		ctx.beginPath();
		ctx.moveTo(x1,y1);
		ctx.lineTo(x2,y2);
		ctx.stroke();
	}

	//arrowHeadAngle: 0 would be continuing the line. Pi will be heading straight back to the source  recomend 2.5 or so
	// static drawArrowHead(xTip,yTip,arrowDirection,arrowHeadAngle,arrowHeadLength,ctx){
	// 	ctx.beginPath();
	// 	ctx.moveTo(xTip,yTip);
	// 	ctx.lineTo(xTip+arrowHeadLength*Math.cos(arrowDirection+arrowHeadAngle),yTip+arrowHeadLength*Math.sin(arrowDirection+arrowHeadAngle));
	// 	ctx.moveTo(xTip,yTip);
	// 	ctx.lineTo(xTip+arrowHeadLength*Math.cos(arrowDirection-arrowHeadAngle),yTip+arrowHeadLength*Math.sin(arrowDirection-arrowHeadAngle));
	// 	ctx.stroke();
	// }

	// static drawArrow(xStart,yStart,xTip,yTip,arrowHeadAngle,arrowHeadLength,ctx){
	// 	ctx.beginPath();
	// 	ctx.moveTo(xStart,yStart);
	// 	ctx.lineTo(xTip,yTip);
	// 	ctx.stroke();
	// 	let arrowDirection = MyMath.findAngleFromTo(xStart,yStart,xTip,yTip);
	// 	CtxAlgs.drawArrowHead(xTip,yTip,arrowDirection,arrowHeadAngle,arrowHeadLength,ctx);
	// }

	//assumes font and color is already set for text. Buffers make it bigger on all sides
	// static drawTextWithBackground(ctx,x,y,text,backgroundColor,bufferX=0,bufferY=0){
	// 	let textWidth = ctx.measureText(text).width;

	// 	let textColor = ctx.fillStyle;

	// 	//draw message background
	// 	ctx.fillStyle = backgroundColor;
	// 	ctx.fillRect(x-bufferX,y+bufferY,textWidth+2*bufferX,-CtxAlgs.getTextSizeFromCtxFont(ctx.font)-2*bufferY);

	// 	//draw message
	// 	ctx.textBaseline = 'bottom';//draw from the lowest part of g
	// 	ctx.fillStyle = textColor;
	// 	ctx.fillText(text,x,y);
	// }

	//                                                         alignment: 'left','center',or 'right/top'
	static drawText(ctx,text,x,y,size,fontName,color=undefined,hAlignment='left',vAlignment='bottom',background=undefined){
		let textLength = CtxAlgs.getTextLength(text,size,fontName,ctx);
		ctx.font = size + 'px ' + fontName;
		ctx.fillStyle = color;

		let xStart=x,yStart=y;
		switch(hAlignment){
			case 'center':
				xStart-=textLength/2;
				break;
			case 'right':
				xStart-=textLength;
				break
		}
		switch(vAlignment){
			case 'center':
				yStart+=size/2;
				break;
			case 'top':
				yStart+=size;
				break
		}
		ctx.fillText(text,xStart,yStart);
	}

	//ctx Font example: 'bold italic 80px Arial'

	static getTextSizeFromCtxFont(ctxFont){
		let regex = MyMath.getPositiveDecimalRegex();
		let match = regex.exec(ctxFont);
		let numText = match[0];
		return Number(numText);
	}

	static changeSizeCtxFont(ctxFont,newNum){
		let regex = MyMath.getPositiveDecimalRegex();
		let match = regex.exec(ctxFont);
		let lowIndex = match.index;
		let oneAfterHighIndex = regex.lastIndex;
		let newCtxFont = ctxFont.slice(0,lowIndex) + newNum.toString() + ctxFont.slice(oneAfterHighIndex);
		return newCtxFont;
	}

	//not tested    changing bold/italic status. '' or 'normal' for none???
	static changeTypeCtxFont(ctxFont,newType){
		let regex = MyMath.getPositiveDecimalRegex();
		let match = regex.exec(ctxFont);
		let numberLowIndex = match.index;
		let newCtxFont = newType + ' ' + ctxFont.slice(numberLowIndex);
		return newCtxFont;
	}

	////untested
	static getTextLength(text,textSize,fontName,ctx){
	  ctx.font = textSize + 'px ' + fontName;
	  return ctx.measureText(text).width;
	}

	static point(x,y,radius,ctx){
		ctx.beginPath();
		ctx.arc(x,y,radius, 0, 2 * Math.PI);
		ctx.fill();
	}
	static circle(x,y,radius,ctx){
		ctx.beginPath();
		ctx.arc(x,y,radius, 0, 2 * Math.PI);
		ctx.stroke();
	}
	static sector(x,y,radius,thetaStart,thetaEnd,ctx){
		ctx.beginPath();
		ctx.moveTo(x,y);
		ctx.arc(x,y,radius, thetaStart, thetaEnd);
		ctx.fill();
	}
	static sectorArc(x,y,radius,thetaStart,thetaEnd,ctx){
		ctx.beginPath();
		// ctx.moveTo(x,y);
		ctx.arc(x,y,radius, thetaStart, thetaEnd);
		ctx.stroke();
	}
	//lineDashArray example: [13, 15]
	static drawDottedLine(x1,y1,x2,y2,ctx,lineDashArray){
		ctx.setLineDash(lineDashArray);
		ctx.beginPath();
		ctx.moveTo(x1,y1);
		ctx.lineTo(x2,y2);
		ctx.stroke();
		ctx.setLineDash([]);//put back to solid line
	}



}