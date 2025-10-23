import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E15 ({x,y,z}){//no colocar valor a x,y,z)

      //figuras en 3d
      var geometry1 = new THREE.CylinderGeometry  (3,8,4,50);
      var material1 = new THREE.MeshBasicMaterial ({
        color:0xA1896D, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1, material1);
      //scene.add (mesh1);
      mesh1.position.set (0,0,0);
   //huesito1
   var geometry2 = new RoundedBoxGeometry (4,2,2,5,100);
    var material2 = new THREE.MeshLambertMaterial ({
        color:0xFFF2F2, side: THREE.DoubleSide 
    });
      
    var mesh2 = new THREE.Mesh(geometry2,material2);
      //scene.add (mesh2);
      mesh2.position.set (5,0,0)
      mesh2.rotation.set(0,0,2.355);

//2
    var geometry3 = new RoundedBoxGeometry (4,2,2,5,100);
    var material3 = new THREE.MeshLambertMaterial ({
        color:0xFFF2F2, side: THREE.DoubleSide 
    });
      
    var mesh3 = new THREE.Mesh(geometry3,material3);
     // scene.add (mesh3);
      mesh3.position.set (-5,0,0)
      mesh3.rotation.set(0,0,-2.355);

      //3
    var geometry4= new RoundedBoxGeometry (4,2,2,5,100);
    var material4 = new THREE.MeshLambertMaterial ({
        color:0xFFF2F2, side: THREE.DoubleSide 
    });
      
    var mesh4 = new THREE.Mesh(geometry4,material4);
     // scene.add (mesh4);
      mesh4.position.set (0,0,5)
      mesh4.rotation.set(0,-1.57,0);

    //4
    var geometry5 = new RoundedBoxGeometry (4,2,2,5,100);
    var material5 = new THREE.MeshLambertMaterial ({
        color:0xFFF2F2, side: THREE.DoubleSide 
    });
      
    var mesh5 = new THREE.Mesh(geometry5,material5);
     //scene.add (mesh5);
      mesh5.position.set (0,0,-5)
      mesh5.rotation.set(0,1.57,0);
       
//centro
    var geometry6 = new RoundedBoxGeometry (6,6,6,5,100);
    var material6 = new THREE.MeshLambertMaterial ({
        color:0xFFF2F2, side: THREE.DoubleSide 
    });
      
    var mesh6 = new THREE.Mesh(geometry6,material6);
    //  scene.add (mesh6);
      mesh6.position.set (0,0,0)
      mesh6.rotation.set(0,1.57,0);



var pan = new THREE.Group();
pan.add(mesh1,mesh2,mesh3,mesh4,mesh5,mesh6);
pan.position.set(x,y,z)
return pan;

}