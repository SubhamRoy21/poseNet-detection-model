//learning part


// // let specs_img;
// let poseNet;
// let capture;
// function setup(){
//     createCanvas(800,500)
//     // img = loadImage('images/images.jpg');
//     capture = createCapture(VIDEO)
//     capture.hide()

//     poseNet = ml5.poseDetection(capture,modelLoaded)
// }

// function modelLoaded(){
//     console.log("Model")
// }
// function draw(){
//     //background(200);
//     // point(200,200);
//     // line(200,200,300,300)
//     // triangle(100,200,300,400,150,450)
//     // rect(500,200,300,100)
//     // ellipse(600,300,10,10)
//     // stroke(255,0,0)
//     // ellipse(100,200,100,100)
//     // ellipse(250,200,100,100)
//     // ellipse(400,200,100,100)
//     // ellipse(550,200,100,100)
//     // ellipse(700,200,100,100)
//     // r = random(0,255);
//     // g = random(0,255);
//     // b = random(0,255);
//     // fill(r,g,b);
//     // ellipse(mouseX,mouseY,50,50)

//     // image(img,mouseX,mouseY,50,50)
//     image(capture,0,0,800,600)


// }

// project part


let poseNet;
let capture;
let noseX,noseY
let singlePose
let skeleton
function setup() {
  createCanvas(800, 500);

  capture = createCapture(VIDEO);
  capture.size(800, 500);
  capture.hide();

  poseNet = ml5.poseNet(capture, modelLoaded);
  poseNet.on('pose',receivedPoses)
}

function receivedPoses(poses){
    console.log(poses)

    if(poses.length>0){
        singlePose = poses[0].pose;
        skeleton = poses[0].skeleton;

        
    }
    console.log(noseX+" " +noseY)
}

function modelLoaded() {
  console.log("Model Loaded");
}

function draw() {
  image(capture, 0, 0);
  fill(255,0,0)
//   ellipse(noseX,noseY,30,30)

 fill(255,0,0);

  if (singlePose) {

    // draw keypoints
    for (let i = 0; i < singlePose.keypoints.length; i++) {
      ellipse(
        singlePose.keypoints[i].position.x,
        singlePose.keypoints[i].position.y,
        10
      );
    }

    // draw skeleton
    stroke(255,0,0);
    strokeWeight(2);
    for (let j = 0; j < skeleton.length; j++) {
      line(
        skeleton[j][0].position.x,
        skeleton[j][0].position.y,
        skeleton[j][1].position.x,
        skeleton[j][1].position.y
      );
    }
}
}