import * as THREE from "../js/three.module.js"
export default function E1 ({x,y,z}) {//no colocar valor a x,y,z

      //figuras en 3d
      var geometry1 = new THREE.CylinderGeometry  (10,10,15,50);
      var material1 = new THREE.MeshBasicMaterial ({
        color:0xF0E2BD, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh1 = new THREE.Mesh(geometry1, material1);
      //scene.add (mesh1);
      mesh1.position.set (0,0,0);

      var geometry2 = new THREE.BoxGeometry (0.2,10,0.2,1,1,100);
      var material2 = new THREE.MeshBasicMaterial ({
        color:0x000000, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,5,0);
      
  
       var geometry4 = new THREE.CircleGeometry( 1.5, 0); 
       var material4 = new THREE.MeshBasicMaterial ({ 
       color: 0xF75E5E, side: THREE.DoubleSide, Wireframe: true
       }); 
       var mesh4 = new THREE.Mesh( geometry4, material4 );
       //scene.add(mesh4);
       mesh4.position.set(-0.7,12.7,0);
       mesh4.rotation.set(0,0,0);

       var geometry5 = new THREE.CircleGeometry( 1.5, 40 ); 
       var material5 = new THREE.MeshBasicMaterial ({ 
       color: 0xF75E5E, side: THREE.DoubleSide, Wireframe: true
       }); 
       var mesh5 = new THREE.Mesh( geometry5, material5 );
       //scene.add(mesh5);
       mesh5.position.set(0,11.5,0);
       mesh5.rotation.set(0,0,0);
       

        var vela= new THREE.Group();
            vela.add (mesh1,mesh2, mesh4, mesh5);
            vela.position.set (x,y,z);
            return vela;
    }
