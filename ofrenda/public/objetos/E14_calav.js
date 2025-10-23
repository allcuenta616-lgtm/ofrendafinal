import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E14 ({x,y,z}){//no colocar valor a x,y,z)
   
// Espacio para colocar los objetos

//craneo 
var geometry01 = new THREE.SphereGeometry(16,16,16);
var material01= new THREE.MeshBasicMaterial({
    color:0xe3dac9
});
var craneo = new THREE.Mesh (geometry01,material01);
craneo.scale.set(1, 1, 1.2);
   //scene.add(craneo);
craneo.position.set (0,0,0)

//mandibula
var geometry02 =  new RoundedBoxGeometry (19,22,17,10,5);
var material02 = new THREE.MeshBasicMaterial({
    color:0Xe3dac9, side: THREE.DoubleSide
    });
var mandibula = new THREE.Mesh(geometry02,material02);
   //scene.add(mandibula);
mandibula.position.set(0,-10,8);

//ojos 
var geometry03 = new THREE.SphereGeometry(5,10,10);
var material03= new THREE.MeshBasicMaterial({
    color:0x000000
});
var ojo1 = new THREE.Mesh(geometry03,material03);
   //scene.add(ojo1);
   ojo1.position.set(-5,0,16)

var geometry04 = new THREE.SphereGeometry(5, 10, 10);
var material04 = new THREE.MeshBasicMaterial({
    color: 0x000000
});
var ojo2 = new THREE.Mesh(geometry04, material04);
   //scene.add(ojo2);
ojo2.position.set(5, 0, 16);

//nariz
var geometry05 = new THREE.ConeGeometry( 3.7,5.3,3);
var material05 = new THREE.MeshBasicMaterial({
    color: 0x000000
});
var nariz = new THREE.Mesh(geometry05,material05);
   //scene.add(nariz);
nariz.position.set(0,-7,16)
nariz.rotation.set(-1.57,0,0);


//boca 
var geo =  new RoundedBoxGeometry (10,2,1,1,5);
var mat =  new THREE.MeshBasicMaterial({
    color:0x000000
});
var boca = new THREE.Mesh(geo,mat);
   //scene.add(boca);
boca.position.set(0,-14.5,17)
//dientes
var geo1 =  new RoundedBoxGeometry (4,2,1,1,5);
var mat1 =  new THREE.MeshBasicMaterial({
    color:0x000000
});
var dientes = new THREE.Mesh(geo1,mat1);
   //scene.add(dientes);
dientes.position.set(-3,-14.5,17)
dientes.rotation.set(0,0,1.57);

var geo2 =  new RoundedBoxGeometry (4,2,1,1,5);
var mat2 =  new THREE.MeshBasicMaterial({
    color:0x000000
});
var dientes2 = new THREE.Mesh(geo2,mat2);
   //scene.add(dientes2);
dientes2.position.set(-0,-14.5,17)
dientes2.rotation.set(0,0,1.57);

var geo3 =  new RoundedBoxGeometry (4,2,1,1,5);
var mat3 =  new THREE.MeshBasicMaterial({
    color:0x000000
});
var dientes3 = new THREE.Mesh(geo3,mat3);
   //scene.add(dientes3);
dientes3.position.set(3,-14.5,17)
dientes3.rotation.set(0,0,1.57);

//detalles 
var geometry06 = new THREE.TorusGeometry(5, 1, 9, 20);
var material06 = new THREE.MeshBasicMaterial({
    color: 0x572364
});
var anillo = new THREE.Mesh(geometry06, material06);
   //scene.add(anillo);
anillo.position.set(5.8, 0, 17);
anillo.rotation.set(0, 0.436, 0);

 //flor
    var geometry07= new RoundedBoxGeometry (1.2,4,1,8,.5)
    var material07= new THREE.MeshBasicMaterial({
    color:0XED9B1F
    });
    var mesh08= new THREE.Mesh(geometry07,material07);
   // scene.add(mesh08);

    var mesh09= new THREE.Mesh(geometry07,material07);
   // scene.add(mesh09);
    mesh09.rotation.set(0,0,0.785);

     var mesh10= new THREE.Mesh(geometry07,material07);
    //scene.add(mesh10);
    mesh10.rotation.set(0,0,1.57);

    var mesh11= new THREE.Mesh(geometry07,material07);
    //scene.add(mesh11);
    mesh11.rotation.set(0,0,2.355);

//petalos

var flor1= new THREE.Group();
flor1.add(mesh08,mesh09,mesh10,mesh11);
 //scene.add(flor1);
flor1.position.set(-8,14,10);
flor1.scale.set(2.5,2.5,2.5)
var flor1A = flor1.clone();
  //scene.add(flor1A);
flor1A.position.set(-8,14,10);
flor1A.rotation.set(0,1.57,0);
var flor2A = flor1.clone();
  //scene.add(flor2A);
flor2A.position.set(-8,14,10);
flor2A.rotation.set(0,2.355,0);
var flor3A = flor1.clone();
  //scene.add(flor3A);
flor3A.position.set(-8,14,10);
flor3A.rotation.set(0,-2.355,0);

var florAB = flor1.clone();
  //scene.add(florAB);
florAB.position.set(0,15,10);

var flor4A = flor1.clone();
  //scene.add(flor4A);
flor4A.position.set(0,15,10);
flor4A.rotation.set(0,1.57,0);
var flor5A = flor1.clone();
  //scene.add(flor5A);
flor5A.position.set(0,15,10);
flor5A.rotation.set(0,2.355,0);
var flor6A = flor1.clone();
  //scene.add(flor6A);
flor6A.position.set(0,15,10);
flor6A.rotation.set(0,-2.355,0);

var florAC = flor1.clone();
  //scene.add(florAC);
florAC.position.set(8,14,10);

var flor7A = flor1.clone();
  //scene.add(flor7A);
flor7A.position.set(8,14,10);
flor7A.rotation.set(0,1.57,0);
var flor8A = flor1.clone();
  //scene.add(flor8A);
flor8A.position.set(8,14,10);
flor8A.rotation.set(0,2.355,0);
var flor9A = flor1.clone();
  //scene.add(flor9A);
flor9A.position.set(8,14,10);
flor9A.rotation.set(0,-2.355,0);
 


var calavera = new THREE.Group();
calavera.add(craneo,mandibula,ojo1,ojo2,nariz,boca,dientes,dientes2,dientes3,anillo,flor1,flor1A,flor2A,flor3A,
flor4A,flor5A,flor6A,flor7A,flor8A,flor9A);
calavera.position.set(x,y,z)
return calavera;

}