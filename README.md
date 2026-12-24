# PlantCareNet

Install with `npm ci`, run locally with `npm run dev`, and build with `npm run build`.

The saved CNN classifies photos in the browser. Its 35 classes use 75 × 75 input images. Scores are uncalibrated and cannot confirm a disease. Results provide simple, locally stored guidance in English, Hindi, Punjabi and Spanish. The translations and guidance should be reviewed by native speakers and agricultural experts before field use.

## Offline and privacy

While online, select **Save for offline use**. This saves the app, model and reference data in browser storage. Keep browser storage available. Offline use requires a browser with service workers and HTTPS (or localhost). AI guidance needs internet and is optional. The prediction and optional notes are shared with NVIDIA only when the user opts in. Configure `NVIDIA_API_KEY` on the server for this feature. Voice playback depends on installed browser voices.

## Evaluation and limitations

The saved research charts describe the notebook evaluation. They do not measure performance on an uploaded photo. Increasing image resolution or adding crops requires retraining and exporting a compatible model. Real-world accuracy requires independent farm photographs with expert-confirmed labels and field evaluation. A photo cannot replace laboratory confirmation. Consult a local agricultural expert before treatment and follow product labels.

The original model export was compared with TensorFlow 2.16.2 on four synthetic inputs, with matching top classes and maximum absolute score differences up to 0.00000114. This numerical comparison does not establish field accuracy. Browser resizing may differ from OpenCV preprocessing.
