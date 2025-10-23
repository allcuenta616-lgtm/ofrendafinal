import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E4 ({x,y,z}) {//no colocar valor a x,y,z

  



// Espacio para colocar los objetos
   //foto
   var geometry01= new THREE. BoxGeometry (20,20,.5);
    var texture1 = new THREE.TextureLoader().load("./assets/perrus.jpg");
    var material02= new THREE.MeshLambertMaterial({map:texture1});
    var mesh01= new THREE.Mesh(geometry01,material02);
  //scene.add(mesh01);
    mesh01.position.set(0,20,0);
   //marco izq
    var geometryb1 = new RoundedBoxGeometry (2,22,2,10,1);
    var mat1= new THREE.MeshLambertMaterial({
    color:0X5c330a, side: THREE.DoubleSide
    });
    var mesh1= new THREE.Mesh(geometryb1,mat1);
   //scene.add(mesh1);
   mesh1.position.set(9.5,20,0);

   //marco der
   var geometryb2 = new RoundedBoxGeometry (2,22,2,10,1);
var mat2 = new THREE.MeshLambertMaterial({
    color:0X5c330a, side: THREE.DoubleSide
});
var mesh2 = new THREE.Mesh(geometryb2,mat2);
//scene.add(mesh2);
mesh2.position.set(-9.5,20,0);

//marco superior
var geometryb3 = new RoundedBoxGeometry (2,21,2,10,1);
var mat3 = new THREE.MeshLambertMaterial({
    color:0X5c330a, side: THREE.DoubleSide
});
var mesh3 = new THREE.Mesh(geometryb3,mat3);
//scene.add(mesh3);
mesh3.position.set(0,30,0);
mesh3.rotation.set (0,0,1.57);

//marco inferior
var geometryb4 = new RoundedBoxGeometry (2,21,2,10,1);
var mat4 = new THREE.MeshLambertMaterial({
    color:0X5c330a, side: THREE.DoubleSide
});
var mesh4 = new THREE.Mesh(geometryb4,mat4);
//scene.add(mesh4);
mesh4.position.set(0,10,0);
mesh4.rotation.set (0,0,1.57);

//tapa
 var geometry5= new THREE. BoxGeometry (20,20,.5);
 var mat5 = new THREE.MeshLambertMaterial({
    color:0X5c330a, side: THREE.DoubleSide
});
var mesh5 = new THREE.Mesh(geometry5,mat5);
//scene.add(mesh5);
mesh5.position.set(0,20,-0.4);

//soporte
var geometry6 = new RoundedBoxGeometry (2,15,2,10,1);
var mat6 = new THREE.MeshLambertMaterial({
    color:0X5c330a, side: THREE.DoubleSide
});
var mesh6 = new THREE.Mesh(geometry6,mat6);
//scene.add(mesh6);
mesh6.position.set(0,15,-5.5);
mesh6.rotation.set (0.785,0,0);
    

var marco2= new THREE.Group();
            marco2.add (mesh01,mesh1,mesh2, mesh3, mesh4, mesh5, mesh6);
            marco2.position.set (x,y,z);
            return marco2;
    }
