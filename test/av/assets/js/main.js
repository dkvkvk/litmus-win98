const geoBtn = document.getElementById('geo');
const networkBtn = document.getElementById('network');
const UABtn = document.getElementById('UAgent');

geoBtn.onclick = showGeo;
networkBtn.onclick = showNetwork;
UABtn.onclick = showUA;

// <!-- wait for specified number of milliseconds, used in allTests and testMic, use with async functions-->
function sleep(s) {
  return new Promise((resolve) => setTimeout(resolve, s * 1000));
}

// <!-- Returns a json object from the given URL parameter -->
async function json(url) {
  let response = await fetch(url);
  return await response.json();
}

// // <!-- function to ask for all required permissions at once -->
// function getPermission() {
//   navigator.mediaDevices.getUserMedia({ audio: true, video: true })
//     .then(function (stream) {
//       console.log('Permissions granted')
//     })
//     .catch(function (err) {
//       console.log(`${err} Permissions denied`)
//     });
// }

// // <!-- runs all tests -->
// async function allTests() {
//   startMic();
//   startWebcam();
//   document.getElementById("leftBtn").click();
//   await sleep(1.5); // sleep function to prevent both audio streams playing at once.
//   document.getElementById("rightBtn").click();
// }

// // <!-- Webcam test -->
function startWebcam() {
  var videoPlayer = document.getElementById('videoPlayer');

  var webcamStream = function (stream) {
    videoPlayer.srcObject = stream;
    document.getElementById('webcam-status').innerHTML = 'Testing Webcam...';
  };

  navigator.mediaDevices
    .getUserMedia({ video: true })
    .then(webcamStream)
    .catch(function (err) {
      console.log(
        `${err} Something went wrong, Please allow webcam permissions!`
      );
    });
}

// // <!-- Microphone test -->
function startMic() {
  const audioChunks = [];
  const recordLength = document.getElementById('recordLength').value;
  var visualizing = false;

  if (!visualizing) {
    visualizing = true;
    audioVisualizer();
  }

  var micStream = async function (stream) {
    console.log('Started recording...');
    document.getElementById('mic-status').innerHTML = 'Testing Microphone...';
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.start();

    mediaRecorder.addEventListener('dataavailable', (event) => {
      audioChunks.push(event.data);
    });

    mediaRecorder.addEventListener('stop', () => {
      const audioBlob = new Blob(audioChunks);
      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audio.play();
    });

    await sleep(recordLength);
    mediaRecorder.stop();
  };

  navigator.mediaDevices
    .getUserMedia({ audio: true })
    .then(micStream)
    .catch(function (err) {
      console.log(
        `${err} Something went wrong, Please allow microphone permissions!`
      );
    });
}
//  <!-- Geolocation tests -->
// <!-- User Agent tests -->
async function getUA() {
  var parser = new UAParser();

  const uaObj = await parser.getResult();

  console.log('object');

  console.log(uaObj);

  return uaObj;
}

async function showUA() {
  const osList = document.getElementById('os');
  const cpuList = document.getElementById('cpu');
  const browserList = document.getElementById('browser');

  const UA = await getUA();
  let uaString = '';

  osList.innerHTML = '0S: ' + UA.os.name + ' ' + UA.os.version + ' <br>';
  cpuList.innerHTML = 'CPU: ' + UA.cpu.architecture + ' <br>';
  browserList.innerHTML = 'Browser: ' + UA.browser.name;

  const UAPopup = document.getElementById('UAView');
  UAPopup.style.display = 'block';

  const closeBtn = document.getElementById('closeUABtn');

  // When the user clicks on <span> (x), close the modal
  closeBtn.onclick = function () {
    UAPopup.style.display = 'none';
  };

  // When the user clicks anywhere outside of the modal, close it
  window.onclick = function (event) {
    if (event.target == UAPopup) {
      UAPopup.style.display = 'none';
    }
  };
}

// toggle sidebar

$(function () {
  // Sidebar toggle behavior through main toggle and peripheral button
  $('#vertSidebarCollapse, #peripheral').on('click', function () {
    $('#vertical-sidebar, #content').toggleClass('active');

    if ($('#vertical-sidebar').hasClass('active')) {
      $('#sidebarBtnText').html('More Tests');
      $('#main-content').removeClass('dim');
    } else {
      $('#sidebarBtnText').html('Less Tests');
      $('#main-content').addClass('dim');
    }
  });
});

///////////////////////////////////////////////////////////////////// These functions still need cleaned up

function audioVisualizer() {
  const numberOfBars = 35;
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
    const ctx = new AudioContext();
    const audioSource = ctx.createMediaStreamSource(stream);
    const analyzer = ctx.createAnalyser();

    audioSource.connect(analyzer);

    const frequencyData = new Uint8Array(analyzer.frequencyBinCount);
    analyzer.getByteFrequencyData(frequencyData);

    const visualizerContainer = document.getElementById('visualizer-container');

    for (let i = 0; i < numberOfBars; i++) {
      const bar = document.createElement('span');
      bar.setAttribute('id', 'bar' + i);
      bar.setAttribute('class', 'visualizer-container-bar');
      visualizerContainer.appendChild(bar);
    }

    function renderFrame() {
      analyzer.getByteFrequencyData(frequencyData);

      for (let i = 0; i < numberOfBars; i++) {
        const index = (i + 10) * 2;
        const fd = frequencyData[index];

        const bar = document.querySelector('#bar' + i);
        if (!bar) {
          continue;
        }

        const barHeight = Math.max(4, fd || 0);
        bar.style.height = barHeight + 'px';
      }

      window.requestAnimationFrame(renderFrame);
    }
    renderFrame();
  });
}

// <!-- Keyboard test -->

function highlightOnlyOnFocus() {
  var keyPressed = '';
  var keyReleased = '';
  document.addEventListener('keydown', (event) => {
    if (event.code != '') {
      keyPressed = event.code;
    } else {
      keyPressed = event.key;
    }

    var key_array = [
      'F1',
      'F2',
      'F3',
      'F4',
      'F5',
      'F6',
      'F7',
      'F8',
      'F9',
      'F10',
      'F11',
      'F12',
      'Tab',
      'AltLeft',
      'AltRight',
      'PrintScreen',
      'ScrollLock',
      'Pause',
      'Insert',
      'Home',
      'PageUp',
      'Delete',
      'End',
      'PageDown',
      'ContextMenu',
      'MetaLeft',
      'MetaRight',
    ];

    if (key_array.includes(keyPressed)) {
      event.preventDefault();
    }

    document.getElementById(keyPressed).style.backgroundColor = '#cccccc';
  });

  document.addEventListener('keyup', (event) => {
    if (event.code != '') {
      keyReleased = event.code;
    } else {
      keyReleased = event.key;
    }
    document.getElementById(keyReleased).style.backgroundColor = '#228B22';
  });
}

function focusOnKeyboardTest() {
  document.getElementById('keyboard-test').focus({ focusVisible: true });
}

//Dead Pixel Test

const colors = ['red', 'green', 'blue', 'white', 'black'];
let currentColorIndex = 0;

const canvas = document.getElementById('canvas');
const context = canvas.getContext('2d');

function fillScreen(color) {
  context.fillStyle = color;
  context.fillRect(0, 0, canvas.width, canvas.height);
}

function startPixelTest() {
  // Request full-screen mode
  if (canvas.requestFullscreen) {
    canvas.requestFullscreen();
  } else if (canvas.mozRequestFullScreen) {
    // Firefox
    canvas.mozRequestFullScreen();
  } else if (canvas.webkitRequestFullscreen) {
    // Chrome, Safari and Opera
    canvas.webkitRequestFullscreen();
  } else if (canvas.msRequestFullscreen) {
    // IE/Edge
    canvas.msRequestFullscreen();
  }

  // Set canvas and controls to full-screen and show them
  canvas.style.display = 'block';
  document.getElementById('controls').style.display = 'flex';

  // Set canvas dimensions to the screen size
  canvas.width = screen.width;
  canvas.height = screen.height;

  // Start with the first color
  fillScreen(colors[currentColorIndex]);

  // Hide the rest of the content
  document.getElementById('main-content').style.display = 'none';
}

function nextColor() {
  currentColorIndex = (currentColorIndex + 1) % colors.length;
  fillScreen(colors[currentColorIndex]);
}

function exitTest() {
  // Clear the canvas and hide it along with the controls
  context.clearRect(0, 0, canvas.width, canvas.height);
  canvas.style.display = 'none';
  document.getElementById('controls').style.display = 'none';

  // Show the main content again
  document.getElementById('main-content').style.display = 'block';

  // Exit full-screen mode if active
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.mozCancelFullScreen) {
    // Firefox
    document.mozCancelFullScreen();
  } else if (document.webkitExitFullscreen) {
    // Chrome, Safari and Opera
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) {
    // IE/Edge
    document.msExitFullscreen();
  }
}

document.getElementById('next').addEventListener('click', nextColor);
document.getElementById('exit').addEventListener('click', exitTest);
