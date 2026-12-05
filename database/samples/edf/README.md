# Amostras de EEG reais (EDF/EDF+)

Arquivos públicos e anonimizados do [PhysioNet](https://physionet.org), usados para validar a leitura de EDF no visualizador do NeuroOpen. Não são dados de pacientes da clínica.

| Arquivo | Base | O que tem | Serve para testar |
|---|---|---|---|
| `S001R01.edf` | EEG Motor Movement/Imagery | 1 min, 64 canais, 160 Hz, olhos abertos em repouso | EDF+, muitos canais, nomes fora do padrão 10-20 (`Fc5.`, `Cz..`) |
| `S001R02.edf` | EEG Motor Movement/Imagery | 1 min, 64 canais, 160 Hz, olhos fechados em repouso | Ritmo alfa posterior (bom para o espectro e o mapa da cabeça) |
| `S001R03.edf` | EEG Motor Movement/Imagery | 2 min, 64 canais, 160 Hz, tarefa motora | Anotações EDF+ (30 eventos T0/T1/T2) na lista de eventos |
| `chb01_03.edf` | CHB-MIT Scalp EEG | 60 min, 23 canais bipolares, 256 Hz, criança com epilepsia | **Crise real entre 2996 s e 3036 s (49:56 a 50:36)**, montagem bipolar já gravada no arquivo, arquivo grande |
| `SC4001E0-PSG.edf` | Sleep-EDF Expanded | 22 h de polissonografia, 2 EEG (Fpz-Cz, Pz-Oz) a 100 Hz + EOG, EMG e outros a 1 Hz | Frequências diferentes por canal, canais que não são EEG, gravação muito longa |
| `SC4001EC-Hypnogram.edf` | Sleep-EDF Expanded | Só anotações: estágios do sono a cada 30 s | Hipnograma (arquivo de anotações separado do sinal) |

## Licença e citação

As três bases são distribuídas no PhysioNet sob a Open Data Commons Attribution License v1.0: o uso é livre, desde que a fonte seja citada.

- **EEG Motor Movement/Imagery:** Schalk G. et al. *BCI2000: a general-purpose brain-computer interface (BCI) system.* IEEE TBME 51(6):1034-1043, 2004.
- **CHB-MIT Scalp EEG:** Shoeb A. *Application of machine learning to epileptic seizure onset detection and treatment.* PhD thesis, MIT, 2009.
- **Sleep-EDF Expanded:** Kemp B. et al. *Analysis of a sleep-dependent neuronal feedback loop: the slow-wave microcontinuity of the EEG.* IEEE TBME 47(9):1185-1194, 2000.
- **PhysioNet:** Goldberger A. et al. *PhysioBank, PhysioToolkit, and PhysioNet.* Circulation 101(23):e215-e220, 2000.
