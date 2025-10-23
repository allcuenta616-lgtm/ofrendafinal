import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E12 ({x,y,z}){//no colocar valor a x,y,z)

    //flor
    var geometry02= new RoundedBoxGeometry (1.2,4,1,8,.5)
    var material02= new THREE.MeshLambertMaterial({
    color:0XED9B1F, side: THREE.DoubleSide
    });
    var mesh02= new THREE.Mesh(geometry02,material02);
   // scene.add(mesh02);

    var mesh03= new THREE.Mesh(geometry02,material02);
   // scene.add(mesh03);
    mesh03.rotation.set(0,0,0.785);

     var mesh04= new THREE.Mesh(geometry02,material02);
    //scene.add(mesh04);
    mesh04.rotation.set(0,0,1.57);

    var mesh05= new THREE.Mesh(geometry02,material02);
    //scene.add(mesh05);
    mesh05.rotation.set(0,0,2.355);

//petalos

var flor1= new THREE.Group();
flor1.add(mesh02,mesh03,mesh04,mesh05);
//scene.add(flor1);
flor1.position.set(0,6,0);
var flor1A = flor1.clone();
//scene.add(flor1A);
flor1A.position.set(0,6,0);
flor1A.rotation.set(0,1.57,0);
var flor2A = flor1.clone();
//scene.add(flor2A);
flor2A.position.set(0,6,0);
flor2A.rotation.set(0,2.355,0);
var flor3A = flor1.clone();
//scene.add(flor3A);
flor3A.position.set(0,6,0);
flor3A.rotation.set(0,-2.355,0);

var xempasuchitl = new THREE.Group();
xempasuchitl.add(flor1,flor1A,flor2A,flor3A);
xempasuchitl.position.set(x,y,z)
return xempasuchitl;

  }