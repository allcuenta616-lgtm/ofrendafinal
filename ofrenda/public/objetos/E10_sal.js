    import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E10 ({x,y,z}) {//no colocar valor a x,y,z

      //platito
      var geometry1 = new THREE.CylinderGeometry  (10,7,2,50,100,50);
      //var material1 = new THREE.MeshBasicMaterial ({color:0x7D3F07, side: THREE.DoubleSide, Wireframe: true})
      var texture01 = new THREE.TextureLoader().load("./assets/plato.png");
       var material3 = new THREE.MeshBasicMaterial ({map:texture01,side:THREE.DoubleSide})
      var mesh1 = new THREE.Mesh(geometry1, material3);
      //scene.add (mesh1);
      mesh1.position.set (0,0,0); 
      mesh1.scale.set (.8,.8,.8);

       var geometry2 = new THREE.CylinderGeometry (7.1,7,1,50);
      var material2 = new THREE.MeshBasicMaterial ({
        color:0x7D3F07, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,-1.2,0);
       mesh2.scale.set (.8,.8,.8);

      var geometry2b = new THREE.CylinderGeometry (10,10,.7,50,40,50);
      var material2b = new THREE.MeshBasicMaterial ({
        color:0x7D3F07, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2b = new THREE.Mesh(geometry2b, material2b);
      //scene.add (mesh2b);
      mesh2b.position.set (0,1,0);
       mesh2b.scale.set (.8,.8,.8);
      

      //arroz
      var geometry3 = new  THREE.SphereGeometry (1.5,.5,5,0,3)
      //var material3 = new THREE.MeshLambertMaterial ({color:0x22C9C9, side: THREE.DoubleSide});
      var texture1 = new THREE.TextureLoader().load("./assets/sal.jpg");
       var material3 = new THREE.MeshBasicMaterial ({map:texture1,side:THREE.DoubleSide})
      var mesh3= new THREE.Mesh (geometry3,material3);
      //scene.add (mesh3);
      mesh3.position.set (0,-1,0);
      mesh3.rotation.set (-1.57,0,0);
      mesh3.scale.set (4,3.5,1);
      
      
    

var sal= new THREE.Group();
            sal.add (mesh1, mesh2, mesh3);
            sal.position.set (x,y,z);
            return sal;
    }