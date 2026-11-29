class AsteroidFactory{
    static fromNumber(number,x=0,y=0,vx=0,vy=0){
        let isPrime = MyMath.isPrime(number);
        let size = AsteroidFactory.sizeFromNumber(number);
        let hp = AsteroidFactory.hpFromNumber(number,isPrime);
        let picture = isPrime?Images.get('grey asteroid 2.png'):Images.get('brown asteroid 2.png');
        let angle = MyMath.random(0,Math.PI*2);
        let angularVelocity = MyMath.randomNorm(0,0.04,-0.06,0.06)///MyMath.random(-0.08,0.08);
        return new Asteroid(x,y,vx,vy,number,size,hp,picture,angle,angularVelocity);
    }

    static sizeFromNumber(number){
        return Math.pow(number,1/3)*10;
    }

    static hpFromNumber(number,isPrime=undefined){
        isPrime ||= MyMath.isPrime(number);
        if(MyMath.isPrime(number)){
            return Math.pow(number,1/3)*10;
        }else{
            return Math.pow(number,1/3)*10/5;
        }
        
    }
}