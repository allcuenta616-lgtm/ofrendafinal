  import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E11 ({x,y,z}) {//no colocar valor a x,y,z
    
      //figuras en 3d
      var geometry1 = new THREE.CylinderGeometry  (10,10,20,50);
      var material1 = new THREE.MeshBasicMaterial ({
        color:0x8F8883, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1, material1);
      //scene.add (mesh1);
      mesh1.position.set (0,5,0);

      var geometry2 = new THREE.CylinderGeometry  (15,10,10,50);
      var material2 = new THREE.MeshBasicMaterial ({
        color:0x8C8781, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,15,0);

    var geometry3 = new THREE.CylinderGeometry  (3,3,5,50);
    var material3 = new THREE.MeshBasicMaterial ({
    color:0x000000, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3, material3);
      //scene.add (mesh3);
      mesh3.position.set (0,0,7.6);
        mesh3.rotation.set(1.57,0,0);

    //COPAL
    var geometry4 = new RoundedBoxGeometry (5,5,8,2,200);
    var material4 = new THREE.MeshLambertMaterial ({
        color:0xE6CD97, side: THREE.DoubleSide 
    });
      
    var mesh4 = new THREE.Mesh(geometry4,material4);
     // scene.add (mesh4);
      mesh4.position.set (0,19,0)
      mesh4.rotation.set(0,0,0.785);

    var geometry5 = new RoundedBoxGeometry (5,5,8,2,200);
    var material5 = new THREE.MeshLambertMaterial ({
        color:0xE6CD97, side: THREE.DoubleSide 
    });
      
    var mesh5 = new THREE.Mesh(geometry5,material5);
     // scene.add (mesh5);
      mesh5.position.set (5,19,8)
      mesh5.rotation.set(0,4.71,0);

    var geometry6 = new RoundedBoxGeometry (5,5,8,2,200);
    var material6 = new THREE.MeshLambertMaterial ({
        color:0xE6CD97, side: THREE.DoubleSide 
    });
      
    var mesh6 = new THREE.Mesh(geometry6,material6);
     // scene.add (mesh6);
      mesh6.position.set (-6,19,3)
      mesh6.rotation.set(0,4.71,0);
      
var copal= new THREE.Group();
            copal.add (mesh1, mesh2, mesh3, mesh4, mesh5, mesh6);
            copal.position.set (x,y,z);
            return copal;
    }