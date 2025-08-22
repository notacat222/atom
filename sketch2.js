function setup() {

  // Use this slider to adjust how many clones to draw
  // slider = createSlider(3, 12, 4, 1)


  // Create the main p5 canvas
  background(0,255);
      createCanvas(windowWidth,windowHeight);
  renderer = createCanvas(windowWidth, windowHeight);
  $canvas = renderer.canvas
  canvasCtx = $canvas.getContext('2d')
  
  // Create a canvas that'll contain our segmentation
  $buffer = document.createElement('canvas')
  var canvas=(windowWidth, windowHeight)
  $buffer.style.display = 'none'
  bufferCtx = $buffer.getContext('2d')
  document.body.appendChild($buffer)
  
  // Configure Handsfree
  handsfree = new Handsfree({
    autostart: true,
    
    models: {
      head: {enabled: false},
      bodypix: {
        enabled: true,
        
        // Uncomment this if it runs slow for you
        // modelConfig: {
        //   architecture: 'MobileNetV1',
        //   outputStride: 8,
        //   multiplier: 0.75,
        //   quantBytes: 2
        // }
      }
    }
  })
  Handsfree.disableAll()

  $buffer.width = handsfree.debugger.video.width
  $buffer.height = handsfree.debugger.video.height
  widthHeightRatio = $buffer.width / $buffer.height
}

  // Create the main p5 canvas
  background(0,255);
      createCanvas(windowWidth,windowHeight);
  renderer = createCanvas(windowWidth, windowHeight);
  $canvas = renderer.canvas
  canvasCtx = $canvas.getContext('2d')
  
  // Create a canvas that'll contain our segmentation
  $buffer = document.createElement('canvas')
  var canvas=(windowWidth, windowHeight)
  $buffer.style.display = 'none'
  bufferCtx = $buffer.getContext('2d')
  document.body.appendChild($buffer)
  
  // Configure Handsfree
  handsfree = new Handsfree({
    autostart: true,
    
    models: {
      head: {enabled: false},
      bodypix: {
        enabled: true,
        
        // Uncomment this if it runs slow for you
        // modelConfig: {
        //   architecture: 'MobileNetV1',
        //   outputStride: 8,
        //   multiplier: 0.75,
        //   quantBytes: 2
        // }
      }
    }
  })
  Handsfree.disableAll()

  $buffer.width = handsfree.debugger.video.width
  $buffer.height = handsfree.debugger.video.height
  widthHeightRatio = $buffer.width / $buffer.height

handsfree = new Handsfree({
  autostart: true,
  models: {
    pose: {
      enabled: true,
      model: 'movenet', // or 'blazepose'
      detector: {
        modelType: 'full' // most accurate, also try 'lite' or 'heavy' for speed/accuracy tradeoffs
      }
    },
    bodypix: {
      enabled: true,
      modelConfig: {
        architecture: 'ResNet50',
        outputStride: 16,
        quantBytes: 4,
        segmentationThreshold: 0.7
      }
    }
  }
});



  
    function draw() {
      
  background(0);

  if (!handsfree?.body?.data || !$buffer.width) return;

  const model = handsfree.model;
  const body = handsfree.body;
  const threshold = 250;

  const w = $buffer.width ;
  const h = w / widthHeightRatio;

  // ========== MASK 1: Black & White Thresholded ==========
  const mask1 = model.bodypix.sdk.toMask(
  body.data,
  { r: 0, g: 0, b: 255, a: 100 },   // Foreground: BLUE
  { r: 255, g: 0, b: 255, a: 255 }  // Background: MAGENTA (for removal)
);

model.bodypix.sdk.drawMask($buffer, handsfree.debugger.video, mask1, 1, 0, false);

let imageData1 = bufferCtx.getImageData(0, 0, $buffer.width, $buffer.height);
for (let i = 0; i < imageData1.data.length; i += 4) {
  const r = imageData1.data[i];
  const g = imageData1.data[i + 1];
  const b = imageData1.data[i + 2];

  // Remove magenta pixels by making them transparent
  if (r === 255 && g === 0 && b === 255) {
    imageData1.data[i + 3] = 0;
  }
}
bufferCtx.putImageData(imageData1, 0, 0);

// Draw the blue mask on the main canvas
canvasCtx.drawImage($buffer, width/40000 , height/8, w, h);

  // ========== MASK 2: Green ==========
  const mask2 = model.bodypix.sdk.toMask(
    body.data,
    { r: 100, g: 255, b: 100, a: 100 },
    { r: 255, g: 0, b: 255, a: 255 }
  );
  model.bodypix.sdk.drawMask($buffer, handsfree.debugger.video, mask2, 1, 0, false);

  let imageData2 = bufferCtx.getImageData(0, 0, $buffer.width, $buffer.height);
  for (let i = 0; i < imageData2.data.length; i += 4) {
    const r = imageData2.data[i];
    const g = imageData2.data[i + 1];
    const b = imageData2.data[i + 2];
    if (r === 255 && g === 0 && b === 255) {
      imageData2.data[i + 3] = 0;
    }
  }
  bufferCtx.putImageData(imageData2, 0, 0);
  canvasCtx.drawImage($buffer, width / 2, height / 8, w, h);

  // ========== MASK 3: Red ==========
  const mask3 = model.bodypix.sdk.toMask(
    body.data,
    { r: 255, g: 0, b: 0, a: 200 },
    { r: 255, g: 0, b: 255, a: 255 }
  );
  model.bodypix.sdk.drawMask($buffer, handsfree.debugger.video, mask3, 1, 0, false);

  let imageData3 = bufferCtx.getImageData(0, 0, $buffer.width, $buffer.height);
  for (let i = 0; i < imageData3.data.length; i += 4) {
    const r = imageData3.data[i];
    const g = imageData3.data[i + 1];
    const b = imageData3.data[i + 2];
    if (r === 255 && g === 0 && b === 255) {
      imageData3.data[i + 3] = 0;
    }
  }
  bufferCtx.putImageData(imageData3, 0, 0);
  canvasCtx.drawImage($buffer, width / 4, height / 7, w, h);
}
// function mousePressed() {
//   if (!fullscreen()) {
//     fullscreen(true); // Enter full screen mode
//     resizeCanvas(windowWidth, windowHeight); // Resize canvas to the full window dimensions
//     video.size(windowWidth, windowHeight); // Resize video to full screen
//   } else {
//     fullscreen(false); // Exit full screen mode if clicked again
//     resizeCanvas(windowWidth, windowHeight); // Resize canvas to window size when exiting full screen
//     video.size(windowWidth, windowHeight); // Resize video back to window size
//   }
// }

