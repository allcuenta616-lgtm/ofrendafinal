 import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E12 ({x,y,z}) {//no colocar valor a x,y,z
    
    
      //figuras en 3d
      var geometry1 = new THREE.CylinderGeometry  (6,6,20,50);
      var material1 = new THREE.MeshBasicMaterial ({
        color:0x85CFDE, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1, material1);
      //scene.add (mesh1);
      mesh1.position.set (0,5,0);

      var geometry2 = new THREE.CylinderGeometry  (3,6,6,50);
      var material2 = new THREE.MeshBasicMaterial ({
        color:0x85CFDE, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,18,0);

      var geometry3 = new THREE.CylinderGeometry  (3,3,9,50);
      var material3 = new THREE.MeshBasicMaterial ({
        color:0x85CFDE, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh3 = new THREE.Mesh(geometry3, material3);
      //scene.add (mesh3);
      mesh3.position.set (0,22,0);


      //tapa
      var geometry4 = new THREE.CylinderGeometry  (3,3.5,2,50);
      var material4 = new THREE.MeshBasicMaterial ({
        color:0x4085D6, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh4 = new THREE.Mesh(geometry4, material4);
      //scene.add (mesh4);
      mesh4.position.set (0,26,0);

      //etiqueta
       var geometry5 = new THREE.CylinderGeometry  (6.5,6.5,5,50);
      var material5 = new THREE.MeshBasicMaterial ({
        color:0x4085D6, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5, material5);
      //scene.add (mesh5);
      mesh5.position.set (0,12,0);

   
    var agua= new THREE.Group();
            agua.add (mesh1, mesh2, mesh3, mesh4, mesh5);
            agua.position.set (x,y,z);
            return agua;
    }
      
