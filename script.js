 document.addEventListener('DOMContentLoaded', () => {
    // Fade-in animation for sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Language change feature
    const languageSelector = document.querySelector('.language');
    
    // Language translations object
    const translations = {
        en: {
            nav: {
                government: 'Government',
                services: 'Services',
                citizenPortal: 'Citizen Portal',
                departments: 'Departments'
            },
            header: {
                login: 'Login'
            },
            home: {
                title: 'Digital Citizen Services',
                description: 'Where every voice becomes action.',
                reportIssue: 'Report an Issue',
                reportDesc: 'Submit civic complaints with evidence',
                trackStatus: 'Track Status',
                trackDesc: 'Monitor your reported issues'
            },
            report: {
                back: '← Back',
                title: 'Report an Issue',
                description: 'Submit civic complaints with evidence and location details',
                issueDetailsTitle: 'Issue Details',
                issueTitle: 'Issue Title *',
                department: 'Department *',
                selectDepartment: 'Select Department',
                priority: 'Priority',
                medium: 'Medium',
                low: 'Low',
                high: 'High',
                descriptionLabel: 'Description *',
                email: 'Email (Optional)',
                saveDraft: 'Save Draft',
                submitIssue: 'Submit Issue',
                evidenceTitle: 'Evidence Capture',
                startCamera: 'Start Camera',
                startCameraBtn: 'Open Camera',
                takePhoto: 'Capture',
                retakePhoto: 'Close',
                dragDrop: 'Drag and drop files here or',
                browseFiles: 'Browse Files',
                supported: 'Supported: JPG, PNG, MP4, PDF, Audio',
                locationTitle: '🗺️ Your Location',
                locationLoading: 'Loading location...',
                locationError: 'Location not available.',
                voiceTitle: 'Voice Recording',
                startRecord: 'Start Recording',
                stopRecord: 'Stop',
                uploadAudio: 'Upload Audio'
            },
            footer: {
                tagline: 'Where every voice becomes action.',
                servicesTitle: 'Government Services',
                fileComplaint: 'File Complaint',
                trackStatus: 'Track Status',
                publicGrievances: 'Public Grievances',
                rti: 'RTI Applications',
                departmentsTitle: 'Departments',
                municipal: 'Municipal Corporation',
                police: 'Police Department',
                publicWorks: 'Public Works',
                health: 'Health Services',
                emergencyTitle: 'Emergency Contact',
                police: 'Police',
                fire: 'Fire',
                ambulance: 'Ambulance',
                helpline: 'Helpline',
                initiative: 'Government of India | Digital India Initiative',
                copyright: '© 2024 Civici Platform. Serving citizens with transparency, efficiency, and accountability.'
            }
        },
        hi: {
            nav: {
                government: 'सरकार',
                services: 'सेवाएं',
                citizenPortal: 'नागरिक पोर्टल',
                departments: 'विभाग'
            },
            header: {
                login: 'लॉग इन करें'
            },
            home: {
                title: 'डिजिटल नागरिक सेवाएं',
                description: 'जहां हर आवाज कार्रवाई बन जाती है।',
                reportIssue: 'एक मुद्दा दर्ज करें',
                reportDesc: 'सबूत के साथ नागरिक शिकायतें दर्ज करें',
                trackStatus: 'स्थिति को ट्रैक करें',
                trackDesc: 'अपनी दर्ज की गई शिकायतों की निगरानी करें'
            },
            report: {
                back: '← वापस जाएँ',
                title: 'एक मुद्दा दर्ज करें',
                description: 'सबूत और स्थान विवरण के साथ नागरिक शिकायतें दर्ज करें',
                issueDetailsTitle: 'मुद्दे का विवरण',
                issueTitle: 'मुद्दे का शीर्षक *',
                department: 'विभाग *',
                selectDepartment: 'विभाग चुनें',
                priority: 'प्राथमिकता',
                medium: 'मध्यम',
                low: 'कम',
                high: 'उच्च',
                descriptionLabel: 'विवरण *',
                email: 'ईमेल (वैकल्पिक)',
                saveDraft: 'ड्राफ्ट सहेजें',
                submitIssue: 'मुद्दा सबमिट करें',
                evidenceTitle: 'साक्ष्य कैप्चर करें',
                startCamera: 'कैमरा शुरू करें',
                startCameraBtn: 'कैमरा खोलें',
                takePhoto: 'कैप्चर करें',
                retakePhoto: 'बंद करें',
                dragDrop: 'फ़ाइलों को यहाँ खींचें और छोड़ें या',
                browseFiles: 'फ़ाइलें ब्राउज़ करें',
                supported: 'समर्थित: JPG, PNG, MP4, PDF, ऑडियो',
                locationTitle: '🗺️ आपका स्थान',
                locationLoading: 'स्थान लोड हो रहा है...',
                locationError: 'स्थान उपलब्ध नहीं है।',
                voiceTitle: 'वॉयस रिकॉर्डिंग',
                startRecord: 'रिकॉर्डिंग शुरू करें',
                stopRecord: 'बंद करें',
                uploadAudio: 'ऑडियो अपलोड करें'
            },
            footer: {
                tagline: 'जहां हर आवाज कार्रवाई बन जाती है।',
                servicesTitle: 'सरकारी सेवाएं',
                fileComplaint: 'शिकायत दर्ज करें',
                trackStatus: 'स्थिति को ट्रैक करें',
                publicGrievances: 'जन शिकायतें',
                rti: 'आरटीआई आवेदन',
                departmentsTitle: 'विभाग',
                municipal: 'नगर निगम',
                police: 'पुलिस विभाग',
                publicWorks: 'लोक निर्माण',
                health: 'स्वास्थ्य सेवाएं',
                emergencyTitle: 'आपातकालीन संपर्क',
                police: 'पुलिस',
                fire: 'अग्नि',
                ambulance: 'एम्बुलेंस',
                helpline: 'हेल्पलाइन',
                initiative: 'भारत सरकार | डिजिटल इंडिया पहल',
                copyright: '© 2024 सिविसी प्लेटफॉर्म। पारदर्शिता, दक्षता और जवाबदेही के साथ नागरिकों की सेवा करना।'
            }
        },
        ta: {
            nav: {
                government: 'அரசு',
                services: 'சேவைகள்',
                citizenPortal: 'குடிமக்கள் போர்டல்',
                departments: 'துறைகள்'
            },
            header: {
                login: 'உள்நுழைக'
            },
            home: {
                title: 'டிஜிட்டல் குடிமக்கள் சேவைகள்',
                description: 'ஒவ்வொரு குரலும் செயலாக மாறும் இடம்.',
                reportIssue: 'ஒரு சிக்கலைப் புகாரளிக்கவும்',
                reportDesc: 'ஆதாரங்களுடன் குடிமைப் புகார்களைச் சமர்ப்பிக்கவும்',
                trackStatus: 'நிலைமையை கண்காணிக்கவும்',
                trackDesc: 'நீங்கள் புகாரளித்த சிக்கல்களைக் கண்காணிக்கவும்'
            },
            report: {
                back: '← பின்னோக்கி',
                title: 'ஒரு சிக்கலைப் புகாரளிக்கவும்',
                description: 'ஆதாரங்கள் மற்றும் இருப்பிட விவரங்களுடன் குடிமைப் புகார்களைச் சமர்ப்பிக்கவும்',
                issueDetailsTitle: 'சிக்கல் விவரங்கள்',
                issueTitle: 'சிக்கலின் தலைப்பு *',
                department: 'துறை *',
                selectDepartment: 'துறையைத் தேர்ந்தெடுக்கவும்',
                priority: 'முன்னுரிமை',
                medium: 'நடுத்தர',
                low: 'குறைந்த',
                high: 'உயர்',
                descriptionLabel: 'விளக்கம் *',
                email: 'மின்னஞ்சல் (விருப்பத்தேர்வு)',
                saveDraft: 'வரைவைச் சேமிக்கவும்',
                submitIssue: 'சிக்கலைச் சமர்ப்பிக்கவும்',
                evidenceTitle: 'ஆதாரத்தைப் பதிவு செய்யவும்',
                startCamera: 'கேமராவைத் தொடங்கவும்',
                startCameraBtn: 'கேமராவைத் திறக்கவும்',
                takePhoto: 'பதிவுசெய்',
                retakePhoto: 'மூடு',
                dragDrop: 'கோப்புகளை இங்கே இழுத்து விடுங்கள் அல்லது',
                browseFiles: 'கோப்புகளை உலாவுக',
                supported: 'ஆதரிக்கப்படுபவை: JPG, PNG, MP4, PDF, ஆடியோ',
                locationTitle: '🗺️ உங்கள் இருப்பிடம்',
                locationLoading: 'இருப்பிடம் ஏற்றப்படுகிறது...',
                locationError: 'இருப்பிடம் கிடைக்கவில்லை.',
                voiceTitle: 'குரல் பதிவு',
                startRecord: 'பதிவைத் தொடங்கவும்',
                stopRecord: 'நிறுத்து',
                uploadAudio: 'ஆடியோவைப் பதிவேற்றவும்'
            },
            footer: {
                tagline: 'ஒவ்வொரு குரலும் செயலாக மாறும் இடம்.',
                servicesTitle: 'அரசு சேவைகள்',
                fileComplaint: 'புகார் பதிவு செய்யவும்',
                trackStatus: 'நிலைமையை கண்காணிக்கவும்',
                publicGrievances: 'பொது குறைகள்',
                rti: 'தகவல் அறியும் உரிமை விண்ணப்பங்கள்',
                departmentsTitle: 'துறைகள்',
                municipal: 'மாநகராட்சி',
                police: 'காவல்துறை',
                publicWorks: 'பொதுப்பணி',
                health: 'சுகாதார சேவைகள்',
                emergencyTitle: 'அவசர தொடர்பு',
                police: 'காவல்துறை',
                fire: 'தீயணைப்பு',
                ambulance: 'ஆம்புலன்ஸ்',
                helpline: 'உதவி எண்',
                initiative: 'இந்திய அரசு | டிஜிட்டல் இந்தியா முன்முயற்சி',
                copyright: '© 2024 சிவசி தளம். வெளிப்படைத்தன்மை, திறன் மற்றும் பொறுப்புணர்வுடன் குடிமக்களுக்கு சேவை செய்தல்.'
            }
        }
    };

    // Function to set translations based on language
    const setLanguage = (lang) => {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const [section, subkey] = key.split('.');
            if (translations[lang] && translations[lang][section] && translations[lang][section][subkey]) {
                const translation = translations[lang][section][subkey];
                
                // Handle different element types
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else if (element.tagName === 'TITLE') {
                    document.title = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
        
        // Handle dropdown options for the report-issue page
        const departmentOptions = document.getElementById('department')?.options;
        const priorityOptions = document.getElementById('priority')?.options;

        if (departmentOptions) {
            const departmentTranslations = [
                translations[lang].report.selectDepartment,
                translations[lang].footer.municipal,
                translations[lang].footer.police
            ];
            for (let i = 0; i < departmentOptions.length; i++) {
                if (departmentTranslations[i]) {
                    departmentOptions[i].textContent = departmentTranslations[i];
                }
            }
        }

        if (priorityOptions) {
            const priorityTranslations = [
                translations[lang].report.medium,
                translations[lang].report.low,
                translations[lang].report.high
            ];
            for (let i = 0; i < priorityOptions.length; i++) {
                 if (priorityTranslations[i]) {
                    priorityOptions[i].textContent = priorityTranslations[i];
                }
            }
        }
    };

    // Event listener for language selector
    languageSelector.addEventListener('change', (event) => {
        const selectedLanguage = event.target.value;
        setLanguage(selectedLanguage);
    });
    
    // Set initial language on page load
    setLanguage(languageSelector.value);


    // Camera Feature
    const video = document.getElementById('video-stream');
    const canvas = document.getElementById('canvas-photo');
    const startCameraButton = document.getElementById('start-camera-btn');
    const capturePhotoButton = document.getElementById('capture-photo-btn');
    const retakePhotoButton = document.getElementById('retake-photo-btn');
    const cameraStatus = document.getElementById('camera-status');
    const capturedPhotoPreview = document.getElementById('captured-photo-preview');
    const previewList = document.getElementById('preview-list'); // Get the preview list
    let stream = null;
    let pendingEvidence = []; // Array to hold all captured photos/videos

    // Helper to render multiple captured previews
    function renderPreview() {
        if (!previewList) return;
        previewList.innerHTML = "";
        if (pendingEvidence.length === 0) {
            previewList.textContent = "No evidence yet"; // Default message for empty list
            return;
        }
        pendingEvidence.forEach((dataUrl, idx) => {
            const isVideo = dataUrl.startsWith('data:video');
            const isAudio = dataUrl.startsWith('data:audio');
            
            let element;
            if (isAudio) {
                element = document.createElement("audio");
                element.controls = true;
                element.title = "Audio Evidence - Click to remove";
                element.style.width = '120px'; // Style audio preview
                element.style.height = '70px';
                element.style.background = '#f0f0f0';
                element.style.border = '2px solid var(--orange)';
            } else { // Image or Video
                element = document.createElement(isVideo ? "video" : "img");
                if (isVideo) {
                    element.controls = true;
                    element.style.width = '120px'; // Style video preview
                    element.style.height = '70px';
                }
            }
            
            element.src = dataUrl;
            element.title = "Click to remove";
            element.onclick = () => { pendingEvidence.splice(idx, 1); renderPreview(); };
            
            previewList.appendChild(element);
        });
    }

    if (startCameraButton) {
        startCameraButton.addEventListener('click', async () => {
            try {
                // Request camera access from the user
                stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: true }); // Request audio for video recording
                video.srcObject = stream;
                
                // Show video, hide canvas and initial status
                video.style.display = 'block';
                canvas.style.display = 'none';
                cameraStatus.style.display = 'none';
                capturedPhotoPreview.style.display = 'none';
                capturedPhotoPreview.innerHTML = ''; // Clear photo preview when starting camera

                // Show capture button and hide start/retake buttons
                startCameraButton.style.display = 'none';
                capturePhotoButton.style.display = 'inline-block';
                retakePhotoButton.style.display = 'none';

                // Show video recording controls
                const startRec = document.getElementById('start-record-btn');
                const stopRec = document.getElementById('stop-record-btn');
                if (startRec) startRec.style.display = 'inline-block';
                if (stopRec) stopRec.style.display = 'none';

            } catch (err) {
                console.error('Error accessing the camera: ', err);
                cameraStatus.textContent = 'Camera access denied.';
                cameraStatus.style.display = 'block';
            }
        });
    }

    if (capturePhotoButton) {
        capturePhotoButton.addEventListener('click', () => {
             if (!stream) { alert("Open camera first"); return; }
            const context = canvas.getContext('2d');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.drawImage(video, 0, 0, canvas.width, canvas.height);

            // Get the captured image as a data URL and add it to the evidence list
            const imageDataUrl = canvas.toDataURL('image/jpeg', 0.85);
            pendingEvidence.push(imageDataUrl);
            renderPreview();

            // Clear the captured photo preview (relying on preview-list)
            if (capturedPhotoPreview) capturedPhotoPreview.innerHTML = '';
            
            // Stop the stream after capturing a photo to free up resources
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
                video.srcObject = null;
                stream = null;
            }
            
            // Show retake button (now "Close") and hide capture/record buttons
            video.style.display = 'none';
            capturePhotoButton.style.display = 'none';
            retakePhotoButton.style.display = 'block';
            
            const startRec = document.getElementById('start-record-btn');
            const stopRec = document.getElementById('stop-record-btn');
            if (startRec) startRec.style.display = 'none';
            if (stopRec) stopRec.style.display = 'none';
        });
    }

    if (retakePhotoButton) {
        retakePhotoButton.addEventListener('click', () => {
            // "Close" button functionality
            // Hide captured image and show initial status
            capturedPhotoPreview.style.display = 'none';
            
            // Reset to initial state, allowing user to start camera again
            video.style.display = 'none';
            canvas.style.display = 'none';
            startCameraButton.style.display = 'block';
            capturePhotoButton.style.display = 'none';
            retakePhotoButton.style.display = 'none';
            cameraStatus.style.display = 'block';
        });
    }


    // File Upload Feature
    const fileUpload = document.getElementById('file-upload');
    const fileList = document.getElementById('file-list');

    if (fileUpload) {
        fileUpload.addEventListener('change', (event) => {
            fileList.innerHTML = ''; // Clear previous list
            const files = event.target.files;
            if (files.length > 0) {
                for (const file of files) {
                    const fileItem = document.createElement('p');
                    fileItem.textContent = file.name;
                    fileList.appendChild(fileItem);
                }
            }
        });
    }


    /* =======================================
     * ========== CORRECTED Map Feature (Leaflet) ==========
     * Ensures the map is visible by calling invalidateSize().
     * ======================================= */
    const mapContainer = document.getElementById('map');
    const geolocStatusEl = document.getElementById('geoloc-status');
    const cameraLocationText = document.getElementById('camera-location-text');
    let mymap = null;
    let marker = null;

    if (mapContainer) {
        try {
            // Initialize the map centered on India (20.5937, 78.9629) with zoom 5
            mymap = L.map('map').setView([20.5937, 78.9629], 5);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(mymap);
            
            // **FIX: Force Leaflet to check the container size**
            // This is crucial if the map is not initially visible/fully rendered.
            mymap.invalidateSize(); 

        } catch (error) {
            console.error("Leaflet Map Initialization Error:", error);
            if (geolocStatusEl) geolocStatusEl.textContent = "Error loading map tiles.";
        }

        document.getElementById('btn-geolocate')?.addEventListener('click', () => {
            if (!navigator.geolocation) {
                alert("Geolocation is not supported by your browser.");
                return;
            }
            if (geolocStatusEl) geolocStatusEl.textContent = "Locating...";

            navigator.geolocation.getCurrentPosition(pos => {
                const lat = pos.coords.latitude,
                    lon = pos.coords.longitude;
                mymap.setView([lat, lon], 15); // Zoom in on the user's location
                if (marker) marker.remove();
                marker = L.marker([lat, lon]).addTo(mymap).bindPopup("📍 You are here").openPopup();
                if (geolocStatusEl) geolocStatusEl.textContent = `Location: ${lat.toFixed(5)}, ${lon.toFixed(5)}`;
                
                // Update camera location display
                if (cameraLocationText) {
                    cameraLocationText.textContent = `Location: ${lat.toFixed(6)}, ${lon.toFixed(6)}`;
                }
            }, err => {
                if (geolocStatusEl) geolocStatusEl.textContent = "Error: " + err.message;
            });
        });
    }

    /* =======================================
     * ========== Voice Recorder Feature (Integrated from index.html) ==========
     * ======================================= */
    let mediaRecorderAudio, audioChunks = []; // Renamed variable to avoid conflict
    const startRecordAudioBtn = document.getElementById('start-record');
    const stopRecordAudioBtn = document.getElementById('stop-record');
    const uploadAudioBtn = document.getElementById('upload-audio');
    const audioPlayback = document.getElementById('audio-playback');

    if (startRecordAudioBtn) {
        startRecordAudioBtn.addEventListener('click', async () => {
            try {
                const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                mediaRecorderAudio = new MediaRecorder(audioStream);
                audioChunks = [];
                
                mediaRecorderAudio.ondataavailable = (e) => {
                    if (e.data.size > 0) audioChunks.push(e.data);
                };
                
                mediaRecorderAudio.onstop = () => {
                    const blob = new Blob(audioChunks, { type: 'audio/webm' });
                    const url = URL.createObjectURL(blob);
                    
                    // Display the recorded audio in the preview list
                    pendingEvidence.push(url);
                    renderPreview(); // Use the existing renderPreview helper
                    
                    audioPlayback.src = url;
                    audioPlayback.style.display = "block";
                    uploadAudioBtn.disabled = false;
                    
                    // Stop the mic stream
                    audioStream.getTracks().forEach(track => track.stop());
                };
                
                mediaRecorderAudio.start();
                startRecordAudioBtn.disabled = true;
                stopRecordAudioBtn.disabled = false;
                uploadAudioBtn.disabled = true; // Disable upload until stop
            } catch (e) {
                alert("Microphone error: " + e.message);
                console.error("Microphone error:", e);
            }
        });
    }

    if (stopRecordAudioBtn) {
        stopRecordAudioBtn.addEventListener('click', () => {
            if (mediaRecorderAudio && mediaRecorderAudio.state !== 'inactive') {
                mediaRecorderAudio.stop();
            }
            startRecordAudioBtn.disabled = false;
            stopRecordAudioBtn.disabled = true;
        });
    }

    if (uploadAudioBtn) {
        uploadAudioBtn.addEventListener('click', () => {
            alert(`Voice evidence uploaded (demo). Total size: ${audioChunks.reduce((s, ch) => s + ch.size, 0)} bytes`);
            uploadAudioBtn.disabled = true;
            audioPlayback.style.display = 'none'; // Hide player after "upload"
        });
    }
    
    // Video recording support (Existing logic, placed after map/audio for cleaner grouping)
    const startRecordBtn = document.getElementById('start-record-btn');
    const stopRecordBtn = document.getElementById('stop-record-btn');
    // 'stream' is defined globally in the camera section.
    let recordedChunks = [];

    if (startRecordBtn) {
        startRecordBtn.addEventListener('click', async () => {
            // ... (existing video start logic) ...
            // The existing video recording logic is preserved here.
            // Ensure stream exists and has audio for recording
            if (!stream) {
                try {
                    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                    const videoEl = document.getElementById('video-stream');
                    videoEl.srcObject = stream;
                    videoEl.style.display = 'block';
                } catch (err) {
                    console.error('Cannot access camera for recording', err);
                    alert('Camera access required to record video.');
                    return;
                }
            } else {
                // If existing stream doesn't have audio tracks, request audio and combine
                const hasAudio = stream.getAudioTracks && stream.getAudioTracks().length > 0;
                if (!hasAudio) {
                    try {
                        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                        // add audio tracks to existing stream
                        audioStream.getAudioTracks().forEach(t => stream.addTrack(t));
                    } catch (e) {
                        console.warn('Audio permission denied; recording will be silent.');
                    }
                }
            }

            recordedChunks = [];
            try {
                mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' });
            } catch (e) {
                try { mediaRecorder = new MediaRecorder(stream); } catch (err) { mediaRecorder = null; }
            }

            if (!mediaRecorder) {
                alert('Recording not supported in this browser.');
                return;
            }

            mediaRecorder.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) recordedChunks.push(e.data);
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(recordedChunks, { type: 'video/webm' });
                const url = URL.createObjectURL(blob);
                
                // Add to evidence list as a video preview
                pendingEvidence.push(url);
                renderPreview();

                // Stop the stream after recording a video to free up resources
                if (stream) {
                    stream.getTracks().forEach(track => track.stop());
                    video.srcObject = null;
                    stream = null;
                }

                // Hide video and recording buttons, show close button
                video.style.display = 'none';
                startRecordBtn.style.display = 'none';
                stopRecordBtn.style.display = 'none';
                retakePhotoButton.style.display = 'block';

                // Display a message
                const previewContainer = document.getElementById('captured-photo-preview');
                if (previewContainer) {
                    previewContainer.innerHTML = 'Video Recorded. See Preview List.';
                }
            };

            mediaRecorder.start();
            startRecordBtn.style.display = 'none';
            capturePhotoButton.style.display = 'none';
            stopRecordBtn.style.display = 'inline-block';
        });
    }

    if (stopRecordBtn) {
        stopRecordBtn.addEventListener('click', () => {
            if (mediaRecorder && mediaRecorder.state !== 'inactive') {
                mediaRecorder.stop();
            }
            stopRecordBtn.style.display = 'none';
            // Don't show start record button immediately, allow close/retake action
            retakePhotoButton.style.display = 'block'; 
        });
    }


    /* --- Additional interactive behaviors --- */
    // Mobile nav toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('primary-nav');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!expanded));
            navMenu.style.display = expanded ? 'none' : 'block';
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && e.target !== navToggle) {
                navMenu.style.display = 'none';
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Make cards clickable (navigate or focus)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.addEventListener('click', (e) => {
            const link = card.querySelector('a');
            if (link && link.href) {
                window.location.href = link.getAttribute('href');
            }
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    // Drag & Drop file handling
    const dropZone = document.getElementById('drop-zone');
    const fileUploadInput = document.getElementById('file-upload');
    const browseFilesBtn = document.getElementById('browse-files');

    if (dropZone) {
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            if (fileUploadInput) {
                // This logic is simplified; in a real app, you'd integrate the uploaded files with the form data/pendingEvidence
                fileUploadInput.files = files;
                fileUploadInput.dispatchEvent(new Event('change'));
            }
        });
    }

    if (browseFilesBtn && fileUploadInput) {
        browseFilesBtn.addEventListener('click', () => fileUploadInput.click());
    }

    // Simple client-side validation and submit stub for report form
    const submitButton = document.querySelector('.submit-button');
    const issueTitle = document.getElementById('issue-title');
    const descriptionField = document.getElementById('description');
    const departmentField = document.getElementById('department');

    if (submitButton) {
        submitButton.addEventListener('click', (e) => {
            e.preventDefault();
            // Basic validation
            const errors = [];
            if (issueTitle && issueTitle.value.trim().length < 5) errors.push('Please provide a short title (5+ chars).');
            if (descriptionField && descriptionField.value.trim().length < 10) errors.push('Description must be at least 10 characters.');
            if (departmentField && departmentField.value === '') errors.push('Please select a department.');

            if (errors.length > 0) {
                alert(errors.join('\n'));
                return;
            }

            // In a real application, you would gather all form data, pendingEvidence, and fileUploadInput.files here.
            alert('Issue submitted (demo). Implement server API to persist.');
        });
    }
});