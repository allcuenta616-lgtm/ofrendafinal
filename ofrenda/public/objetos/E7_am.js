import * as THREE from "../js/three.module.js"
import {RoundedBoxGeometry} from "../js/RoundedBoxGeometry.js"
export default function E7 ({x,y,z}) {//no colocar valor a x,y,z
    
    
      //platito
      var geometry1 = new THREE.CylinderGeometry  (10,7,2,50,100,50);
      //var material1 = new THREE.MeshBasicMaterial ({color:0x7D3F07, side: THREE.DoubleSide, Wireframe: true})
      var texture01 = new THREE.TextureLoader().load("./assets/plato.png");
       var material3 = new THREE.MeshBasicMaterial ({map:texture01,side:THREE.DoubleSide})
      var mesh1 = new THREE.Mesh(geometry1, material3);
      //scene.add (mesh1);
      mesh1.position.set (0,0,0); 

       var geometry2 = new THREE.CylinderGeometry (7.1,7,1,50);
      var material2 = new THREE.MeshBasicMaterial ({
        color:0x7D3F07, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2 = new THREE.Mesh(geometry2, material2);
      //scene.add (mesh2);
      mesh2.position.set (0,-1.5,0);


      var geometry2b = new THREE.CylinderGeometry (10,10,.7,50,40,50);
      var material2b = new THREE.MeshBasicMaterial ({
        color:0x7D3F07, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh2b = new THREE.Mesh(geometry2b, material2b);
      //scene.add (mesh2b);
      mesh2b.position.set (0,1,0);
      

      //arroz
      var geometry3 = new  THREE.SphereGeometry (1.5,.5,5,0,3)
      //var material3 = new THREE.MeshLambertMaterial ({color:0x22C9C9, side: THREE.DoubleSide});
      var texture1 = new THREE.TextureLoader().load("./assets/arroz.jpg");
       var material3 = new THREE.MeshBasicMaterial ({map:texture1,side:THREE.DoubleSide})
      var mesh3= new THREE.Mesh (geometry3,material3);
      //scene.add (mesh3);
      mesh3.position.set (2,-1,0);
      mesh3.rotation.set (-1.57,0,0);
      mesh3.scale.set (4,3.5,1);
      
      //pollo
     var geometry8 = new RoundedBoxGeometry (2.5,2.5,5,2.5,5);
    var material8 = new THREE.MeshBasicMaterial ({
        color:0x422205, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh8 = new THREE.Mesh (geometry8, material8);
      //scene.add (mesh8);
      mesh8.position.set (-5,0,-1.5);


       var geometry08 = new  THREE.SphereGeometry (2,8,5)
       var material08 = new THREE.MeshBasicMaterial ({
        color:0x422205, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh08 = new THREE.Mesh (geometry08,material08);
      //scene.add (mesh08);
      mesh08.position.set (-5,.2,-2.7);
      mesh08.scale.set (.85,.85,.85);
      
      var geometry08b = new  THREE.SphereGeometry (2,8,5)
       var material08b = new THREE.MeshBasicMaterial ({
        color:0x422205, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh08b = new THREE.Mesh (geometry08b,material08b);
      //scene.add (mesh08b);
      mesh08b.position.set (-5,.2,-1.5);
      mesh08b.scale.set (.75,.75,.75);


     //huesito
      var geometry9 = new  RoundedBoxGeometry (1.2,1.2,5,2,5);
      var material9 = new THREE.MeshBasicMaterial ({
        color:0x422205, side: THREE.DoubleSide, Wireframe: true
      })
      var mesh9 = new THREE.Mesh(geometry9, material9);
      //scene.add (mesh9);
      mesh9.position.set (-5,0,1);
      
      //ajonjolí
      var geometry10 = new THREE.CircleGeometry (1,10);
      var material10 = new THREE.MeshBasicMaterial ({
        color:0xF5DFA6, side: THREE.DoubleSide, Wireframe: true
      })

      var mesh10 = new THREE.Mesh(geometry10,material10);
      //scene.add (mesh10);
      mesh10.position.set (-5,1.3,0)
      mesh10.rotation.set (-1.57,0,-.45);
      mesh10.scale.set (.1,.2,.2);

      var geometry10a = new THREE.CircleGeometry (1,10);
      var material10a = new THREE.MeshBasicMaterial ({
        color:0xF5DFA6, side: THREE.DoubleSide, Wireframe: true
      })

      var mesh10a = new THREE.Mesh(geometry10a,material10a);
      //scene.add (mesh10a);
      mesh10a.position.set (-5.3,1.2,0)
      mesh10a.rotation.set (-1.57,0,-.45);
      mesh10a.scale.set (.1,.2,.2);

      var geometry10a1 = new THREE.CircleGeometry (1,10);
      var material10a1 = new THREE.MeshBasicMaterial ({
        color:0xF5DFA6, side: THREE.DoubleSide, Wireframe: true
      })

      var mesh10a1 = new THREE.Mesh(geometry10a1,material10a1);
      //scene.add (mesh10a1);
      mesh10a1.position.set (-5.3,1.2,-.5)
      mesh10a1.rotation.set (-1.57,0,-.45);
      mesh10a1.scale.set (.1,.2,.2);

      var geometry10a2 = new THREE.CircleGeometry (1,10);
      var material10a2 = new THREE.MeshBasicMaterial ({
        color:0xF5DFA6, side: THREE.DoubleSide, Wireframe: true
      })

      var mesh10a2 = new THREE.Mesh(geometry10a2,material10a2);
      //scene.add (mesh10a2);
      mesh10a2.position.set (-5,1.8,-3)
      mesh10a2.rotation.set (-1.57,0,-.45);
      mesh10a2.scale.set (.1,.2,.2);

      
      var geometry10a3 = new THREE.CircleGeometry (1,10);
      var material10a3 = new THREE.MeshBasicMaterial ({
        color:0xF5DFA6, side: THREE.DoubleSide, Wireframe: true
      })

      var mesh10a3 = new THREE.Mesh(geometry10a3,material10a3);
      //scene.add (mesh10a3);
      mesh10a3.position.set (-5,1.8,-2)
      mesh10a3.rotation.set (-1.57,0,-.45);
      mesh10a3.scale.set (.1,.2,.2);

        var geometry10a4 = new THREE.CircleGeometry (1,10);
      var material10a4 = new THREE.MeshBasicMaterial ({
        color:0xF5DFA6, side: THREE.DoubleSide, Wireframe: true
      })

      var mesh10a4 = new THREE.Mesh(geometry10a4,material10a4);
      //scene.add (mesh10a4);
      mesh10a4.position.set (-5,1.8,-1.5)
      mesh10a4.rotation.set (-1.57,0,-.45);
      mesh10a4.scale.set (.1,.2,.2);

      var geometry10a5 = new THREE.CircleGeometry (1,10);
      var material10a5 = new THREE.MeshBasicMaterial ({
        color:0xF5DFA6, side: THREE.DoubleSide, Wireframe: true
      })

      var mesh10a5 = new THREE.Mesh(geometry10a5,material10a5);
      //scene.add (mesh10a5);
      mesh10a5.position.set (-5.5,1.8,-1.5)
      mesh10a5.rotation.set (-1.57,0,-.45);
      mesh10a5.scale.set (.1,.2,.2);
          
    


var am= new THREE.Group();
            am.add (mesh1, mesh2,mesh2b, mesh3, mesh8, mesh08, mesh08b, mesh9, mesh10, mesh10a, mesh10a1, mesh10a2, mesh10a3, mesh10a4, mesh10a5);
            am.position.set (x,y,z);
            return am;
    }