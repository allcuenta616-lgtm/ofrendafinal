import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E1aaa ({x,y,z}) {//no colocar valor a x,y,z

var geometry01 = new THREE. BoxGeometry (100,0.5,100);
var material01 = new THREE.MeshLambertMaterial({
    color:0x000000, side: THREE.DoubleSide
});
var mesh01= new THREE.Mesh (geometry01,material01);
//scene.add (mesh01);
mesh01.position.set (0,0,0);
mesh01.receiveShadow = true;


// Espacio para colocar los objetos
    var geometry01 = new THREE.BoxGeometry (1.2,4,1.5,8,.5);
    var material01 = new THREE.MeshLambertMaterial ({
        color:0xFA8E0A, side: THREE.DoubleSide 
    });
      var mesh01 = new THREE.Mesh(geometry01,material01);
     

      var geometry02 = new RoundedBoxGeometry (1.2,4,1.5,8,.5);
    var material02 = new THREE.MeshLambertMaterial ({
        color:0xFA8E0A, side: THREE.DoubleSide 
    });
    //Petalos de 45 en 45 grados 
      var mesh02 = new THREE.Mesh(geometry02,material02);
      //scene.add (mesh02);

      var mesh03 = new THREE.Mesh(geometry02,material02);
      //scene.add (mesh03);
      mesh03.rotation.set(0,0,0.785);

       var mesh04 = new THREE.Mesh(geometry02,material02);
      //scene.add (mesh04);
      mesh04.rotation.set(0,0,1.57);

      var mesh05 = new THREE.Mesh(geometry02,material02);
      //scene.add (mesh05);
      mesh05.rotation.set(0,0,2.355);
      

      var flor1 = new THREE.Group();
      //flor1.add (mesh02,mesh03,mesh04,mesh05);
      //scene.add (flor1);
      flor1.position.set (-2,2,0);

      var flor1A = flor1.clone ();
      //scene.add (flor1A);
      flor1A.position.set (-2,2,0);
      flor1A.rotation.set(0,1.57,0);

      var flor2 = flor1.clone ();
      //scene.add (flor2);
      flor2.position.set (2,2,0);

      var flor2A = flor1.clone ();
      //scene.add (flor2A);
      flor2A.position.set (2,2,0);
      flor2A.rotation.set(0,1.57,0);

      var flor3 = flor1.clone ();
      //scene.add (flor3);
      flor3.position.set (2,2,4);

      var flor3A = flor1.clone ();
       //scene.add (flor3A);
       flor3A.position.set (2,2,4);
      flor3A.rotation.set(0,1.57,0);

      var flor4 = flor1.clone ();
      //scene.add (flor4);
      flor4.position.set (-2,2,4);

      var flor4A = flor1.clone ();
       //scene.add (flor4A);
       flor4A.position.set (-2,2,4);
      flor4A.rotation.set(0,1.57,0);

      var flor5 = flor1.clone ();
      //scene.add (flor5);
      flor5.position.set (-2,2,-4);

      var flor5A = flor1.clone ();
      //scene.add (flor5A);
       flor5A.position.set (-2,2,-4);
      flor5A.rotation.set(0,1.57,0);

      var flor6 = flor1.clone ();
      //scene.add (flor6);
      flor6.position.set (2,2,-4);

      var flor6A = flor1.clone ();
       //scene.add (flor6A);
       flor6A.position.set (2,2,-4);
      flor6A.rotation.set(0,1.57,0);

      var flor7 = flor1.clone ();
      //scene.add (flor7);
      flor7.position.set (2,2,8);

      var flor7A = flor1.clone ();
       //scene.add (flor7A);
       flor7A.position.set (2,2,8);
      flor7A.rotation.set(0,1.57,0);

      var flor8 = flor1.clone ();
      //scene.add (flor8);
      flor8.position.set (-2,2,8);

      var flor8A = flor1.clone ();
       //scene.add (flor8A);
       flor8A.position.set (-2,2,8);
      flor8A.rotation.set(0,1.57,0);

      var flor9 = flor1.clone (); 
      //scene.add (flor9);
      flor9.position.set (2,2,12);

      var flor9A = flor1.clone ();
       //scene.add (flor9A);
       flor9A.position.set (2,2,12);
      flor9A.rotation.set(0,1.57,0);

      var flor10 = flor1.clone ();
      //scene.add (flor10);
      flor10.position.set (-2,2,12);

      var flor10A = flor1.clone ();
       //scene.add (flor10A);
       flor10A.position.set (-2,2,12);
      flor10A.rotation.set(0,1.57,0);

      var flor11 = flor1.clone ();
      //scene.add (flor11);
      flor11.position.set (-2,2,-8);

      var flor11A = flor1.clone ();
       //scene.add (flor11A);
       flor11A.position.set (-2,2,-8);
      flor11A.rotation.set(0,1.57,0);

      var flor12 = flor1.clone ();
      //scene.add (flor12);
      flor12.position.set (2,2,-8);

      var flor12A = flor1.clone ();
       //scene.add (flor12A);
       flor12A.position.set (2,2,-8);
      flor12A.rotation.set(0,1.57,0);


      var flor13 = flor1.clone ();
      //scene.add (flor13);
      flor13.position.set (2,2,-12);

      var flor13A = flor1.clone ();
       //scene.add (flor13A);
       flor13A.position.set (2,2,-12);
      flor13A.rotation.set(0,1.57,0);

      
      var flor14 = flor1.clone ();
      //scene.add (flor14);
      flor14.position.set (-2,2,-12);

      var flor14A = flor1.clone ();
      // scene.add (flor14A);
       flor14A.position.set (-2,2,-12);
      flor14A.rotation.set(0,1.57,0);

      var flor15 = flor1.clone ();
      //scene.add (flor15);
      flor15.position.set (-2,2,16);

      var flor15A = flor1.clone ();
       //scene.add (flor15A);
       flor15A.position.set (-2,2,16);
      flor15A.rotation.set(0,1.57,0);

       var flor16 = flor1.clone ();
      //scene.add (flor16);
      flor16.position.set (2,2,16);

      var flor16A = flor1.clone ();
       //scene.add (flor16A);
       flor16A.position.set (2,2,16);
      flor16A.rotation.set(0,1.57,0);

       var flor17 = flor1.clone ();
      //scene.add (flor17);
      flor17.position.set (2,2,20);

      var flor17A = flor1.clone ();
      // scene.add (flor17A);
       flor17A.position.set (2,2,20);
      flor17A.rotation.set(0,1.57,0);

       var flor18 = flor1.clone ();
      //scene.add (flor18);
      flor18.position.set (-2,2,20);

      var flor18A = flor1.clone ();
       //scene.add (flor18A);
       flor18A.position.set (-2,2,20);
      flor18A.rotation.set(0,1.57,0);

      var flor19 = flor1.clone ();
      //scene.add (flor19);
      flor19.position.set (6,2,0);

      var flor19A = flor1.clone ();
       //scene.add (flor19A);
       flor19A.position.set (6,2,0);
      flor19A.rotation.set(0,1.57,0);

      var flor20 = flor1.clone ();
      //scene.add (flor20);
      flor20.position.set (6,2,-4);

      var flor20A = flor1.clone ();
      // scene.add (flor20A);
       flor20A.position.set (6,2,-4);
      flor20A.rotation.set(0,1.57,0);

       var flor21 = flor1.clone ();
      //scene.add (flor21);
      flor21.position.set (10,2,-4);

      var flor21A = flor1.clone ();
      // scene.add (flor21A);
       flor21A.position.set (10,2,-4);
      flor21A.rotation.set(0,1.57,0);

      var flor22 = flor1.clone ();
      //scene.add (flor22);
      flor22.position.set (10,2,0);

      var flor22A = flor1.clone ();
      // scene.add (flor22A);
       flor22A.position.set (10,2,0);
      flor22A.rotation.set(0,1.57,0);

      var flor23 = flor1.clone ();
      //scene.add (flor23);
      flor23.position.set (-10,2,0);

      var flor23A = flor1.clone ();
      // scene.add (flor23A);
       flor23A.position.set (-10,2,0);
      flor23A.rotation.set(0,1.57,0);

      var flor24 = flor1.clone ();
      //scene.add (flor24);
      flor24.position.set (-6,2,-4);

      var flor24A = flor1.clone ();
       //scene.add (flor24A);
       flor24A.position.set (-6,2,-4);
      flor24A.rotation.set(0,1.57,0);

      
      var flor25 = flor1.clone ();
     // scene.add (flor25);
      flor25.position.set (-10,2,-4);

      var flor25A = flor1.clone ();
       //scene.add (flor25A);
       flor25A.position.set (-10,2,-4);
      flor25A.rotation.set(0,1.57,0);

      var flor26 = flor1.clone ();
     // scene.add (flor26);
      flor26.position.set (-6,2,0);

      var flor26A = flor1.clone ();
       //scene.add (flor26A);
       flor26A.position.set (-6,2,0);
      flor26A.rotation.set(0,1.57,0);

     var cruz= new THREE.Group();
     cruz.add (flor1,flor2,flor3);
     cruz.position.set (x,y,z);
     return cruz;

}