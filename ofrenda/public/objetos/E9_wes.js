
    import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E9 ({x,y,z}) {//no colocar valor a x,y,z
    
    
      //circulos
      var geometry1 = new THREE.SphereGeometry  (1,50,50);
      var material1 = new THREE.MeshBasicMaterial ({
        color:0xffffff, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1, material1);
      //scene.add (mesh1);
      mesh1.position.set (0,1,0);

      var geometry2 = new THREE.SphereGeometry  (1,50,50);
      var material2 = new THREE.MeshBasicMaterial ({
        color:0xffffff, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,-0.5,0);

     var geometry3 = new RoundedBoxGeometry (7,2.5,2,50,50);
    var material3 = new THREE.MeshBasicMaterial ({
        color:0xffffff, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh3 = new THREE.Mesh (geometry3, material3);
      //scene.add (mesh3);
      mesh3.position.set (3,0,0);

      var geometry4 = new THREE.SphereGeometry  (1,50,50);
      var material4 = new THREE.MeshBasicMaterial ({
        color:0xffffff, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh4 = new THREE.Mesh(geometry4, material4);
      //scene.add (mesh4);
      mesh4.position.set (6.8,1,0);

      var geometry5 = new THREE.SphereGeometry  (1,50,50);
      var material5 = new THREE.MeshBasicMaterial ({
        color:0xffffff, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh5 = new THREE.Mesh(geometry5, material5);
      //scene.add (mesh5);
      mesh5.position.set (6.7,-0.5,0);

    

var wes= new THREE.Group();
            wes.add (mesh1, mesh2, mesh3, mesh4, mesh5);
            wes.position.set (x,y,z);
            return wes;
    }