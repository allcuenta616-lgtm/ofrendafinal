import * as THREE from "../js/three.module.js"
export default function E2 ({x,y,z}) {//no colocar valor a x,y,z


      var geometry1 = new THREE.BoxGeometry (10,2.5,2.5,5,5,8);
      var material1 = new THREE.MeshBasicMaterial ({
        color:0xBD7915, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1, material1);
      //scene.add (mesh1);
      mesh1.position.set (0,0,0);

      var geometry2 = new THREE.BoxGeometry (2.5,12,2.5,5,5,8);
      var material2 = new THREE.MeshBasicMaterial ({
        color:0xBD7915, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,-2,0);

       var cru= new THREE.Group();
           cru.add (mesh1,mesh2);
           cru.position.set (x,y,z);
           return cru;
    }