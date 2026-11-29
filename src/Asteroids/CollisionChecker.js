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

    //finds asteroids within this circle
    static findAsteroidsInRadius(x,y,radius){
        let list = CollisionChecker.asteroidList;
        let asteroidsInRadius = [];
        for(let i=0;i<list.length;i++){
            let asteroid = list[i];

            if(Math.hypot(x-asteroid.x,y-asteroid.y)<radius+asteroid.radius) asteroidsInRadius.push(asteroid);
        }

        return asteroidsInRadius;
    }

    //finds the first asteroid in collision path
    //returns {asteroid,collisionPoint,distance} or null
    static getLineCollisionInfo(startPoint,normalizedDirectionVector,maxDistance=Number.POSITIVE_INFINITY,excludeAsteroid=null){
        let asteroidsInPath = CollisionChecker.getAsteroidsInPath(startPoint,normalizedDirectionVector);
        

        //find the closest one
        let closestAsteroid = null;
        let closestCollisionPoint = null;
        let closestDistance = Number.POSITIVE_INFINITY;
        for(let i=0;i<asteroidsInPath.length;i++){
            let asteroid = asteroidsInPath[i];
            if(asteroid===excludeAsteroid) continue;

            let collisionPoint = CollisionChecker.getCollisionPoint(asteroid,startPoint,normalizedDirectionVector);
            let distanceToCollisionPoint = Math.hypot(startPoint[0]-collisionPoint[0],startPoint[1]-collisionPoint[1]);
            if(distanceToCollisionPoint>maxDistance) continue;
            if(distanceToCollisionPoint<closestDistance){
                closestAsteroid = asteroid;
                closestCollisionPoint = collisionPoint;
                closestDistance = distanceToCollisionPoint;
            }
        }

        if(closestAsteroid==null) return null;
        return {asteroid:closestAsteroid, collisionPoint:closestCollisionPoint, distance:closestDistance};
    }

    //get all asteroids touching the ray
    static getAsteroidsInPath(startPoint,normalizedDirectionVector){
        let asteroidsInPath = [];
        let asteroidList = CollisionChecker.asteroidList;
        for(let i=0;i<asteroidList.length;i++){
            let asteroid = asteroidList[i];

            if(CollisionChecker.asteroidInPath(asteroid,startPoint,normalizedDirectionVector)) asteroidsInPath.push(asteroid);
        }
        return asteroidsInPath;
    }
    // returns whether the asteroid is touching the ray
    static asteroidInPath(asteroid,startPoint,normalizedDirectionVector){
        let distanceOfPointToLine = LA.findDistanceOfPointToLine([asteroid.x,asteroid.y],startPoint,normalizedDirectionVector);
        if(distanceOfPointToLine>asteroid.radius) return false;

        if(Math.hypot(asteroid.x-startPoint[0],asteroid.y-startPoint[1])<asteroid.radius) return true;//it started inside the asteroid

        //check if asteroid is in front  (A-C)dot N > 0
        // let vectorCToA = LA.subtractVectors([asteroid.x,asteroid.y],startPoint);
        // let dot = LA.dotProduct(vectorCToA,normalizedDirectionVector);
        // return dot>0;
        return normalizedDirectionVector[0]*(asteroid.x-startPoint[0])+normalizedDirectionVector[1]*(asteroid.y-startPoint[1])>0;
    }

    static getCollisionPoint(asteroid,startPoint,normalizedDirectionVector){
        let closestPointOnLine = LA.findClosestPointOnLineToPoint([asteroid.x,asteroid.y],startPoint,normalizedDirectionVector);
        let radius = asteroid.radius;
        let distanceToLine = Math.hypot(closestPointOnLine[0]-asteroid.x,closestPointOnLine[1]-asteroid.y);//asteroid.__ccDistanceToLine;
        let distanceFromClosestPointOnLineToCollisionPoint = Math.sqrt(radius*radius-distanceToLine*distanceToLine);
        let collisionPoint = LA.addVectors(closestPointOnLine,LA.scaleVector(-distanceFromClosestPointOnLineToCollisionPoint,normalizedDirectionVector));
        return collisionPoint;
    }
}