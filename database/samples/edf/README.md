# Sample EEG recordings (EDF/EDF+)

Public, de-identified recordings from [PhysioNet](https://physionet.org). The demo seed uses them, and they help test how the NeuroOpen viewer reads EDF files. They are not data from real clinic patients.

| File | Dataset | Contents | Useful for testing |
|---|---|---|---|
| `S001R01.edf` | EEG Motor Movement/Imagery | 1 min, 64 channels, 160 Hz, resting with eyes open | EDF+, many channels, labels outside the 10-20 standard (`Fc5.`, `Cz..`) |
| `S001R02.edf` | EEG Motor Movement/Imagery | 1 min, 64 channels, 160 Hz, resting with eyes closed | Posterior alpha rhythm (good for the spectrum and the head map) |
| `S001R03.edf` | EEG Motor Movement/Imagery | 2 min, 64 channels, 160 Hz, motor task | EDF+ annotations (30 T0/T1/T2 events) in the event list |
| `chb01_03.edf` | CHB-MIT Scalp EEG | 60 min, 23 bipolar channels, 256 Hz, child with epilepsy | **Real seizure from 2996 s to 3036 s (49:56 to 50:36)**, bipolar montage recorded in the file, large file |
| `SC4001E0-PSG.edf` | Sleep-EDF Expanded | 22 h polysomnography: 2 EEG channels (Fpz-Cz, Pz-Oz) at 100 Hz, plus EOG, EMG and others at 1 Hz | Different sampling rates per channel, non-EEG channels, very long recording |
| `SC4001EC-Hypnogram.edf` | Sleep-EDF Expanded | Annotations only: sleep stages every 30 s | Hypnogram (annotation file separate from the signal) |

## License and citation

The three datasets are distributed on PhysioNet under the [Open Data Commons Attribution License v1.0](https://opendatacommons.org/licenses/by/1-0/). Use is free as long as the source is cited.

- **EEG Motor Movement/Imagery** ([physionet.org/content/eegmmidb](https://physionet.org/content/eegmmidb/1.0.0/)): Schalk G. et al. *BCI2000: a general-purpose brain-computer interface (BCI) system.* IEEE TBME 51(6):1034-1043, 2004.
- **CHB-MIT Scalp EEG** ([physionet.org/content/chbmit](https://physionet.org/content/chbmit/1.0.0/)): Shoeb A. *Application of machine learning to epileptic seizure onset detection and treatment.* PhD thesis, MIT, 2009.
- **Sleep-EDF Expanded** ([physionet.org/content/sleep-edfx](https://physionet.org/content/sleep-edfx/1.0.0/)): Kemp B. et al. *Analysis of a sleep-dependent neuronal feedback loop: the slow-wave microcontinuity of the EEG.* IEEE TBME 47(9):1185-1194, 2000.
- **PhysioNet:** Goldberger A. et al. *PhysioBank, PhysioToolkit, and PhysioNet.* Circulation 101(23):e215-e220, 2000.
