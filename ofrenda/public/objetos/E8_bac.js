
    import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E8 ({x,y,z}) {//no colocar valor a x,y,z
    
    var geometry1 = new THREE.CylinderGeometry (2,2,10,90);
    var material1 = new THREE.MeshBasicMaterial ({
        color:0xB0CBD1, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh1 = new THREE.Mesh (geometry1, material1);
      //scene.add (mesh1);
      mesh1.position.set (0,0,0);
      
      var geometry2 = new THREE.CylinderGeometry (.8,2,1,90);
    var material2 = new THREE.MeshBasicMaterial ({
        color:0xB0CBD1, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh (geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,5.5,0);

     var geometry3 = new THREE.CylinderGeometry (.7,.8,2,90);
    var material3 = new THREE.MeshBasicMaterial ({
        color:0xB0CBD1, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh3 = new THREE.Mesh (geometry3, material3);
      //scene.add (mesh3);
      mesh3.position.set (0,6.9,0);

      var geometry04 = new THREE.CylinderGeometry (.7,.8,2,90);
    var material04 = new THREE.MeshBasicMaterial ({
        color:0xffffff, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh04 = new THREE.Mesh (geometry04, material04);
      //scene.add (mesh4);
      mesh04.position.set (0,8.9,0);
      
      //etiqueta
      var geometry4 = new THREE.CylinderGeometry (2.1,2.1,3.5,100,59,100,50);
    //var material4 = new THREE.MeshBasicMaterial ({  color:0xffffff, side: THREE.DoubleSide, Wireframe: true})
    var texture01 = new THREE.TextureLoader().load("./assets/baca.jpg");  
    var material4 = new THREE.MeshBasicMaterial ({map:texture01,side:THREE.DoubleSide})
    var mesh4 = new THREE.Mesh (geometry4, material4);
      //scene.add (mesh4);
      mesh4.position.set (0,1,0);

var bac= new THREE.Group();
            bac.add (mesh1, mesh2, mesh3, mesh04, mesh4);
            bac.position.set (x,y,z);
            return bac;
    }