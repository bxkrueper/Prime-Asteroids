class CollisionChecker{
    static asteroidList = [];

    static addAsteroid(asteroid){
        CollisionChecker.asteroidList.push(asteroid);
    }
    static removeAsteroid(asteroid){
        let index = CollisionChecker.asteroidList.indexOf(asteroid);

        if (index>-1) {
            CollisionChecker.asteroidList.splice(index, 1);
        }
    }

    static findAsteroidThatTouchesPoint(x,y){
        let list = CollisionChecker.asteroidList;
        for(let i=0;i<list.length;i++){
            let asteroid = list[i];

            if(asteroid.contains(x,y)) return asteroid;
        }

        return null;
    }
}