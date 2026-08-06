/*example usage:
var sound = Sounds.get("Navi Fly.mp3");

sound.play(); IF ALREADY PLAYING, IT RESETS!!!!!
sound.pause();
sound.load(): Reloads the audio element to apply changes to the source or settings.
sound.canPlayType(mimeType): Checks if the browser supports a specific audio format (e.g., 'audio/mpeg')

properties:
currentTime (seconds)
volume (0.0-1.0)
muted (true/false)
playbackRate: Adjusts the playback speed (e.g., 2.0 for double speed)
*/
class _Sounds{

  static pathToSoundFolder = "audio/";/////have main class set this?

  constructor(){
    this._map = {};
  }

  //src is relative to the base directory for sounds (pathTosoundFolder will be added before it)
  get(src){
    if(src in this._map){
            return this._map[src];
        }else{
            var mySound = new Audio(_Sounds.pathToSoundFolder + src);
            this._map[src] = mySound;

            console.log('loaded sound: ' + src);
            return mySound;
        }
  }
}

var Sounds = new _Sounds();








































// /////////a single audio object can only play one sound at a time. try cylcling 5 or so sounds?  or duplicate if already playing  var sound2 = sound.cloneNode()
// "use strict";
// //from  https://www.w3schools.com/graphics/game_sound.asp
// function _sound(src) {
//   this.sound = document.createElement("audio");
//   this.sound.src = src;
//   this.sound.setAttribute("preload", "auto");
//   this.sound.setAttribute("controls", "none");
//   this.sound.style.display = "none";
//   document.body.appendChild(this.sound);
//   this.play = function(){
//     this.sound.play();
//   }
//   this.stop = function(){
//     this.sound.pause();
//   }
// }

// class SoundCache{
//     constructor(){
//         this._map = {};
//     }
    
//     //include extension in src, not path to audio ex: "Navi Fly.mp3"
//     getSound(src){
//         if(src in this._map){
//             return this._map[src];
//         }else{
//             var mySound = new _sound("../audio/" + src);//////////////get absolute path to audio???
//             this._map[src] = mySound;

//             console.log('loaded sound: ' + src);
//         }
//     }

//     unCacheSound(src){
//         if(src in this._map){
//             delete this._map[src].play;
//             console.log('unCached sound: ' + src);
//         }else{
//             console.log('nothing to delete');
//         }
//     }

//     // play(src){
//     //   var sound = this.getSound(src);
//     //   if(sound.ended){
//     //     var sound2 = sound.cloneNode();
//     //     sound2.play();
//     //   }else{
//     //     sound.play();
//     //   }
//     // }
// }

// var Sounds = new SoundCache();
