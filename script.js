import { createApp, ref, reactive, onMounted, watch } from 'vue';
import DOMPurify from 'dompurify';

createApp({
    setup() {
        const canvas = ref(null);
        const ctx = ref(null);
        const audioPlayer = ref(null);
        const uiLanguage = ref('English');
        const warningIcons = [
            '/warning_5735886.png',
            '/warning_2218567.png',
            '/alert_5610989.png',
            '/android-warning-64.png',
            '/fbi_logo.png',
            '/black_spot.png',
        ];
        
        const showNotification = ref(true);
        const showGithubNotification = ref(true);
        
        const settings = reactive({
            year: 2000,
            device: 'VHS',
            androidBrand: 'Samsung',
            iosVersion: 'iOS 15',
            captureType: 'Camera',
            quality: 'low',
            watermarkType: 'none',
            warningText: 'WARNING: Federal law provides severe civil and criminal penalties for the unauthorized reproduction, distribution, or exhibition of copyrighted motion pictures, video tapes, DVDs, or video discs.',
            companyName: 'ACME Entertainment',
            useCompanyImage: false,
            companyLogo: null,
            logo: null,
            selectedWarningIcon: 0,
            backgroundColor: '#000000',
            textColor: '#ffffff',
            language: 'English',
            fontFamily: 'Arial',
            playAudio: true,
            audioType: 'beep',
            linuxMode: false,
            blackSpots: false,
            androidSafeMode: false,
            factoryReset: false,
            effects: {
                scanlines: true,
                noise: true,
                glitch: false,
                blur: false,
                vhsTrackingLines: false,
                colorShift: false,
                crt: false,
                vignette: false,
                deadPixels: false,
                interlacing: false,
                verticalHold: false,
                dustAndScratches: false,
                filmGrain: false,
                brokenScreen: false,
                burnedPixels: false,
                lcdBleed: false,
                staticBands: false,
                flickering: false,
                ycbcrNoise: false,
                pixelation: false,
                mosaicEffect: false,
                signalLoss: false,
                tearingEffect: false,
                digitalArtifacts: false,
                blackHoles: false,
                memoryLoss: false,
                dataCorruption: false,
                powerFailure: false,
                vintageTv: false,
                raindrops: false,
                batteryLow: false,
                textGlitch: false,
                boldText: false,
                textShadow: false,
            },
            customText: {
                enabled: false,
                header: 'WARNING',
                footer: 'All Rights Reserved'
            }
        });
        
        let canvasImage = null;
        let warningAudio = null;
        
        const uiTranslations = {
            'English': {
                title: 'Anti-Piracy Screen Generator',
                settings: 'Settings',
                basic: 'Basic',
                advanced: 'Advanced',
                effects: 'Effects',
                audio: 'Audio',
                year: 'Year:',
                device: 'Device:',
                androidBrand: 'Android Brand:',
                iosVersion: 'iOS Version:',
                captureType: 'Capture Type:',
                quality: 'Quality:',
                watermarkType: 'Screen Watermark:',
                language: 'Language:',
                fontFamily: 'Text Font:',
                warningText: 'Warning Text:',
                companyName: 'Company Name:',
                useCompanyImage: 'Use Image Instead of Company Name',
                companyLogo: 'Company Logo Image:',
                deviceLogo: 'Device Logo Image:',
                warningIcon: 'Warning Icon:',
                customTextOptions: 'Custom Text Options:',
                useCustomText: 'Use Custom Text',
                header: 'Header:',
                footer: 'Footer:',
                backgroundColor: 'Background Color:',
                textColor: 'Text Color:',
                basicEffects: 'Basic Effects:',
                advancedEffects: 'Advanced Effects:',
                additionalErrors: 'Additional Errors:',
                screenErrors: 'Screen Errors:',
                newEffects: 'New Effects:',
                textEffects: 'Text Effects:',
                playAudio: 'Play Warning Audio',
                audioType: 'Audio Type:',
                voiceLanguage: 'Voice language will match your selected interface language',
                testAudio: 'Test Audio',
                randomSettings: 'Random Settings',
                generate: 'Generate',
                download: 'Download',
                preview: 'Preview',
                scanlines: 'Scanlines',
                noise: 'Static Noise',
                glitch: 'Glitch Effect',
                blur: 'Blur',
                vhsTrackingLines: 'VHS Tracking Lines',
                colorShift: 'RGB Color Shift',
                crt: 'CRT Curvature',
                vignette: 'Vignette Effect',
                deadPixels: 'Dead Pixels',
                interlacing: 'Interlacing',
                verticalHold: 'Vertical Hold',
                dustAndScratches: 'Dust & Scratches',
                filmGrain: 'Film Grain',
                brokenScreen: 'Broken Screen',
                burnedPixels: 'Burned-in Pixels',
                lcdBleed: 'LCD Backlight Bleed',
                staticBands: 'Static Bands',
                flickering: 'Screen Flickering',
                ycbcrNoise: 'Color Compression Artifacts',
                pixelation: 'Pixelation',
                mosaicEffect: 'Mosaic Distortion',
                signalLoss: 'Signal Loss',
                tearingEffect: 'Screen Tearing',
                digitalArtifacts: 'Digital Compression Artifacts',
                blackHoles: 'Black Holes',
                memoryLoss: 'Memory Loss',
                dataCorruption: 'Data Corruption',
                blackSpots: 'Black Spots',
                linuxMode: 'Linux Mode',
                androidSafeMode: 'Android Safe Mode',
                factoryReset: 'Factory Reset Warning',
                powerFailure: 'Power Failure',
                vintageTv: 'Vintage TV',
                raindrops: 'Raindrops on Screen',
                batteryLow: 'Low Battery',
                textGlitch: 'Text Glitch',
                boldText: 'Bold Text',
                textShadow: 'Text Shadow',
                none: 'None'
            },
            'Spanish': {
                title: 'Generador de Pantallas Anti-Piratería',
                settings: 'Configuración',
                basic: 'Básico',
                advanced: 'Avanzado',
                effects: 'Efectos',
                audio: 'Audio',
                year: 'Año:',
                device: 'Dispositivo:',
                androidBrand: 'Marca de Android:',
                iosVersion: 'Versión de iOS:',
                captureType: 'Tipo de Captura:',
                quality: 'Calidad:',
                watermarkType: 'Marca de Agua:',
                language: 'Idioma:',
                fontFamily: 'Fuente de Texto:',
                warningText: 'Texto de Advertencia:',
                companyName: 'Nombre de la Empresa:',
                useCompanyImage: 'Usar Imagen en Lugar del Nombre',
                companyLogo: 'Logo de la Empresa:',
                deviceLogo: 'Logo del Dispositivo:',
                warningIcon: 'Icono de Advertencia:',
                customTextOptions: 'Opciones de Texto Personalizado:',
                useCustomText: 'Utilizar un Texte Personalizado',
                header: 'Encabezado:',
                footer: 'Pie de Página:',
                backgroundColor: 'Color de Fondo:',
                textColor: 'Color de Texto:',
                basicEffects: 'Efectos de Base:',
                advancedEffects: 'Efectos Avanzados:',
                additionalErrors: 'Errores Adicionales:',
                screenErrors: 'Errores de Pantalla:',
                newEffects: 'Nuevos Efectos:',
                textEffects: 'Efectos de Texto:',
                playAudio: 'Reproducir Audio de Advertencia',
                audioType: 'Tipo de Audio:',
                voiceLanguage: 'La langue de la voix correspondra à la langue d\'interface sélectionnée',
                testAudio: 'Probar Audio',
                randomSettings: 'Configuración Aleatoria',
                generate: 'Generar',
                download: 'Descargar',
                preview: 'Vista Previa',
                scanlines: 'Líneas de Escaneo',
                noise: 'Ruido Estático',
                glitch: 'Efecto Glitch',
                blur: 'Desenfoque',
                vhsTrackingLines: 'Líneas de Tracking VHS',
                colorShift: 'Cambio de Color RGB',
                crt: 'Curvatura CRT',
                vignette: 'Efecto Viñeta',
                deadPixels: 'Pixels Morts',
                interlacing: 'Entrelazado',
                verticalHold: 'Retención Vertical',
                dustAndScratches: 'Polvo y Rasguños',
                filmGrain: 'Grano de Película',
                brokenScreen: 'Pantalla Rota',
                burnedPixels: 'Píxeles Quemados',
                lcdBleed: 'Sangrado de Retroiluminación LCD',
                staticBands: 'Bandas Estáticas',
                flickering: 'Scintillement d\'Écran',
                ycbcrNoise: 'Artefacts de Compression de Couleur',
                pixelation: 'Pixellisation',
                mosaicEffect: 'Distorsion en Mosaïque',
                signalLoss: 'Pérdida de Señal',
                tearingEffect: 'Déchirement d\'Écran',
                digitalArtifacts: 'Artefacts de Compression Numérique',
                blackHoles: 'Trous Noirs',
                memoryLoss: 'Pérdida de Mémoire',
                dataCorruption: 'Corruption de Données',
                blackSpots: 'Manchas Negras',
                linuxMode: 'Modo Linux',
                androidSafeMode: 'Modo Sans Échec Android',
                factoryReset: 'Advertencia de Réinitialisation d\'Usine',
                powerFailure: 'Panne de Courant',
                vintageTv: 'TV Vintage',
                raindrops: 'Gotas de Lluvia en Pantalla',
                batteryLow: 'Batterie Faible',
                textGlitch: 'Glitch de Texte',
                boldText: 'Texte en Gras',
                textShadow: 'Ombre de Texte',
                none: 'Ninguno'
            },
            'French': {
                title: 'Générateur d\'Écran Anti-Piratage',
                settings: 'Paramètres',
                basic: 'Base',
                advanced: 'Avancé',
                effects: 'Effets',
                audio: 'Audio',
                year: 'Année:',
                device: 'Appareil:',
                androidBrand: 'Marque Android:',
                iosVersion: 'Version iOS:',
                captureType: 'Type de Capture:',
                quality: 'Qualité:',
                watermarkType: 'Filigrane d\'Écran:',
                language: 'Langue:',
                fontFamily: 'Police de Texte:',
                warningText: 'Texte d\'Avertissement:',
                companyName: 'Nom de l\'Entreprise:',
                useCompanyImage: 'Utiliser une Image au Lieu du Nom',
                companyLogo: 'Logo de l\'Entreprise:',
                deviceLogo: 'Logo de l\'Appareil:',
                warningIcon: 'Icône d\'Avertissement:',
                customTextOptions: 'Options de Texte Personnalisé:',
                useCustomText: 'Utiliser un Texte Personnalisé',
                header: 'En-tête:',
                footer: 'Pied de Page:',
                backgroundColor: 'Couleur de Fond:',
                textColor: 'Couleur du Texte:',
                basicEffects: 'Effets de Base:',
                advancedEffects: 'Effets Avancés:',
                additionalErrors: 'Erreurs Supplémentaires:',
                screenErrors: 'Erreurs d\'Écran:',
                newEffects: 'Nouveaux Effets:',
                textEffects: 'Effets de Texte:',
                playAudio: 'Jouer l\'Audio d\'Avertissement',
                audioType: 'Type d\'Audio:',
                voiceLanguage: 'La langue de la voix correspondra à la langue d\'interface sélectionnée',
                testAudio: 'Tester l\'Audio',
                randomSettings: 'Paramètres Aléatoires',
                generate: 'Générer',
                download: 'Télécharger',
                preview: 'Aperçu',
                scanlines: 'Lignes de Balayage',
                noise: 'Bruit Statique',
                glitch: 'Effet Glitch',
                blur: 'Flou',
                vhsTrackingLines: 'Lignes de Tracking VHS',
                colorShift: 'Décalage de Couleur RGB',
                crt: 'Courbure CRT',
                vignette: 'Effet Vignette',
                deadPixels: 'Pixels Morts',
                interlacing: 'Entrelacement',
                verticalHold: 'Maintien Vertical',
                dustAndScratches: 'Poussière et Rayures',
                filmGrain: 'Grain de Film',
                brokenScreen: 'Écran Cassé',
                burnedPixels: 'Pixels Brûlés',
                lcdBleed: 'Fuite de Rétroéclairage LCD',
                staticBands: 'Bandes Statiques',
                flickering: 'Scintillement d\'Écran',
                ycbcrNoise: 'Artefacts de Compression de Couleur',
                pixelation: 'Pixellisation',
                mosaicEffect: 'Distorsion en Mosaïque',
                signalLoss: 'Perte de Signal',
                tearingEffect: 'Déchirement d\'Écran',
                digitalArtifacts: 'Artefacts de Compression Numérique',
                blackHoles: 'Trous Noirs',
                memoryLoss: 'Pérdida de Mémoire',
                dataCorruption: 'Corruption de Données',
                blackSpots: 'Taches Noires',
                linuxMode: 'Mode Linux',
                androidSafeMode: 'Mode Sans Échec Android',
                factoryReset: 'Avertissement de Réinitialisation d\'Usine',
                powerFailure: 'Panne de Courant',
                vintageTv: 'TV Vintage',
                raindrops: 'Gouttes de Pluie sur l\'Écran',
                batteryLow: 'Batterie Faible',
                textGlitch: 'Glitch de Texte',
                boldText: 'Texte en Gras',
                textShadow: 'Ombre de Texte',
                none: 'Aucun'
            },
            'German': {
                title: 'Anti-Piraterie-Bildschirmgenerator',
                settings: 'Einstellungen',
                basic: 'Grundlegend',
                advanced: 'Erweitert',
                effects: 'Effekte',
                audio: 'Audio',
                year: 'Jahr:',
                device: 'Gerät:',
                androidBrand: 'Android-Marke:',
                iosVersion: 'iOS-Version:',
                captureType: 'Aufnahmetyp:',
                quality: 'Qualität:',
                watermarkType: 'Bildschirm-Wasserzeichen:',
                language: 'Sprache:',
                fontFamily: 'Textschriftart:',
                warningText: 'Warntext:',
                companyName: 'Firmenname:',
                useCompanyImage: 'Bild statt Firmennamen verwenden',
                companyLogo: 'Firmenlogo-Bild:',
                deviceLogo: 'Gerätelogo-Bild:',
                warningIcon: 'Warnsymbol:',
                customTextOptions: 'Benutzerdefinierte Textoptionen:',
                useCustomText: 'Benutzerdefinierten Text verwenden',
                header: 'Kopfzeile:',
                footer: 'Fußzeile:',
                backgroundColor: 'Hintergrundfarbe:',
                textColor: 'Textfarbe:',
                basicEffects: 'Grundlegende Effekte:',
                advancedEffects: 'Erweiterte Effekte:',
                additionalErrors: 'Zusätzliche Fehler:',
                screenErrors: 'Bildschirmfehler:',
                newEffects: 'Neue Effekte:',
                textEffects: 'Texteffekte:',
                playAudio: 'Warnaudio abspielen',
                audioType: 'Audiotyp:',
                voiceLanguage: 'Die Sprachsprache entspricht der ausgewählten Oberflächensprache',
                testAudio: 'Audio testen',
                randomSettings: 'Zufällige Einstellungen',
                generate: 'Generieren',
                download: 'Herunterladen',
                preview: 'Vorschau',
                scanlines: 'Scanlinien',
                noise: 'Statisches Rauschen',
                glitch: 'Effekt Glitch',
                blur: 'Unschärfe',
                vhsTrackingLines: 'VHS-Tracking-Linien',
                colorShift: 'RGB-Farbverschiebung',
                crt: 'CRT-Krümmung',
                vignette: 'Effekt Vignetten',
                deadPixels: 'Tote Pixel',
                interlacing: 'Interlacing',
                verticalHold: 'Vertikale Haltung',
                dustAndScratches: 'Staub & Kratzer',
                filmGrain: 'Filmkorn',
                brokenScreen: 'Zerbrochener Bildschirm',
                burnedPixels: 'Eingebrannte Pixel',
                lcdBleed: 'LCD-Hintergrundbeleuchtung Bluten',
                staticBands: 'Statische Bänder',
                flickering: 'Bildschirmflimmern',
                ycbcrNoise: 'Farbkompressionsartefakte',
                pixelation: 'Verpixelung',
                mosaicEffect: 'Mosaik-Verzerrung',
                signalLoss: 'Signalverlust',
                tearingEffect: 'Screen Tearing',
                digitalArtifacts: 'Digitale Kompressionsartefakte',
                blackHoles: 'Schwarze Löcher',
                memoryLoss: 'Speicherverlust',
                dataCorruption: 'Datenbeschädigung',
                blackSpots: 'Schwarze Flecken',
                linuxMode: 'Linux-Modus',
                androidSafeMode: 'Android-Sicherheitsmodus',
                factoryReset: 'Werksreset-Warnung',
                powerFailure: 'Stromausfall',
                vintageTv: 'Vintage-TV',
                raindrops: 'Regentropfen auf dem Bildschirm',
                batteryLow: 'Niedriger Akku',
                textGlitch: 'Text-Glitch',
                boldText: 'Fettgedruckter Text',
                textShadow: 'Textschatten',
                none: 'Keine'
            },
            'Japanese': {
                title: '海賊版防止画面ジェネレーター',
                settings: '設定',
                basic: '基本',
                advanced: '詳細',
                effects: 'エフェクト',
                audio: 'オーディオ',
                year: '年:',
                device: 'デバイス:',
                androidBrand: 'Androidブランド:',
                iosVersion: 'iOSバージョン:',
                captureType: 'キャプチャタイプ:',
                quality: '品質:',
                watermarkType: '画面ウォーターマーク:',
                language: '言語:',
                fontFamily: 'テキストフォント:',
                warningText: '警告テキスト:',
                companyName: '会社名:',
                useCompanyImage: '会社名の代わりに画像を使用',
                companyLogo: '会社ロゴ画像:',
                deviceLogo: 'デバイスロゴ画像:',
                warningIcon: '警告アイコン:',
                customTextOptions: 'カスタムテキストオプション:',
                useCustomText: 'カスタムテキストを使用',
                header: 'ヘッダー:',
                footer: 'フッター:',
                backgroundColor: '背景色:',
                textColor: 'テキスト色:',
                basicEffects: '基本エフェクト:',
                advancedEffects: '高度なエフェクト:',
                additionalErrors: '追加エラー:',
                screenErrors: '画面エラー:',
                newEffects: '新しいエフェクト:',
                textEffects: 'テキストエフェクト:',
                playAudio: '警告オーディオを再生',
                audioType: 'オーディオタイプ:',
                voiceLanguage: '音声言語は選択したインターフェース言語と一致します',
                testAudio: 'オーディオをテスト',
                randomSettings: 'ランダム設定',
                generate: '生成',
                download: 'ダウンロード',
                preview: 'プレビュー',
                scanlines: 'スキャンライン',
                noise: '静的ノイズ',
                glitch: 'グリッチエフェクト',
                blur: 'ぼかし',
                vhsTrackingLines: 'VHSトラッキングライン',
                colorShift: 'RGB色シフト',
                crt: 'CRT曲率',
                vignette: 'ビネットエフェクト',
                deadPixels: '死んだピクセル',
                interlacing: 'インターレース',
                verticalHold: '垂直ホールド',
                dustAndScratches: 'ほこりと引っかき傷',
                filmGrain: 'フィルムグレイン',
                brokenScreen: '画面破損',
                burnedPixels: '焼き付きピクセル',
                lcdBleed: 'LCDバックライトブリード',
                staticBands: '静的バンド',
                flickering: '画面ちらつき',
                ycbcrNoise: '色彩圧縮アーティファクト',
                pixelation: 'ピクセル化',
                mosaicEffect: 'モザイク歪み',
                signalLoss: '信号損失',
                tearingEffect: '画面ティアリング',
                digitalArtifacts: 'デジタル圧縮アーティファクト',
                blackHoles: 'ブラックホール',
                memoryLoss: 'メモリ損失',
                dataCorruption: 'データ破損',
                blackSpots: '黒い斑点',
                linuxMode: 'Linuxモード',
                androidSafeMode: 'Androidセーフモード',
                factoryReset: '工場出荷時リセット警告',
                powerFailure: '電源障害',
                vintageTv: 'ビンテージTV',
                raindrops: '画面上の雨滴',
                batteryLow: 'バッテリー低下',
                textGlitch: 'テキストグリッチ',
                boldText: '太字テキスト',
                textShadow: 'テキスト影',
                none: 'なし'
            },
            'Chinese': {
                title: '反盗版屏幕生成器',
                settings: '设置',
                basic: '基本',
                advanced: '高级',
                effects: '效果',
                audio: '音频',
                year: '年份:',
                device: '设备:',
                androidBrand: 'Android品牌:',
                iosVersion: 'iOS版本:',
                captureType: '捕获类型:',
                quality: '质量:',
                watermarkType: '屏幕水印:',
                language: '语言:',
                fontFamily: '文本字体:',
                warningText: '警告文本:',
                companyName: '公司名称:',
                useCompanyImage: '使用图像代替公司名称',
                companyLogo: '公司徽标图像:',
                deviceLogo: '设备徽标图像:',
                warningIcon: '警告图标:',
                customTextOptions: '自定义文本选项:',
                useCustomText: '使用自定义文本',
                header: '标题:',
                footer: '页脚:',
                backgroundColor: '背景颜色:',
                textColor: '文本颜色:',
                basicEffects: '基本效果:',
                advancedEffects: '高级效果:',
                additionalErrors: '附加错误:',
                screenErrors: '屏幕错误:',
                newEffects: '新效果:',
                textEffects: '文本效果:',
                playAudio: '播放警告音频',
                audioType: '音频类型:',
                voiceLanguage: '语音语言将与选择的界面语言匹配',
                testAudio: '测试音频',
                randomSettings: '随机设置',
                generate: '生成',
                download: '下载',
                preview: '预览',
                scanlines: '扫描线',
                noise: '静态噪音',
                glitch: '故障效果',
                blur: '模糊',
                vhsTrackingLines: 'VHS跟踪线',
                colorShift: 'RGB颜色偏移',
                crt: 'CRT曲率',
                vignette: '渐晕效果',
                deadPixels: '死像素',
                interlacing: '隔行扫描',
                verticalHold: '垂直保持',
                dustAndScratches: '灰尘和划痕',
                filmGrain: '胶片颗粒',
                brokenScreen: '破碎屏幕',
                burnedPixels: '烧屏像素',
                lcdBleed: 'LCD背光溢出',
                staticBands: '静态条带',
                flickering: '屏幕闪烁',
                ycbcrNoise: '色彩压缩伪影',
                pixelation: '像素化',
                mosaicEffect: '马赛克失真',
                signalLoss: '信号丢失',
                tearingEffect: '屏幕撕裂',
                digitalArtifacts: '数字压缩伪影',
                blackHoles: '黑洞',
                memoryLoss: '内存丢失',
                dataCorruption: '数据损坏',
                blackSpots: '黑点',
                linuxMode: 'Linux模式',
                androidSafeMode: 'Android安全模式',
                factoryReset: '出厂重置警告',
                powerFailure: '电源故障',
                vintageTv: '复古电视',
                raindrops: '屏幕上的雨滴',
                batteryLow: '电池低',
                textGlitch: '文本故障',
                boldText: '粗体文本',
                textShadow: '文本阴影',
                none: '无'
            },
            'Russian': {
                title: 'Генератор Экрана Защиты от Пиратства',
                settings: 'Настройки',
                basic: 'Основные',
                advanced: 'Расширенные',
                effects: 'Эффекты',
                audio: 'Аудио',
                year: 'Год:',
                device: 'Устройство:',
                androidBrand: 'Марка Android:',
                iosVersion: 'Версия iOS:',
                captureType: 'Тип Захвата:',
                quality: 'Качество:',
                watermarkType: 'Водяной Знак:',
                language: 'Язык:',
                fontFamily: 'Шрифт Текста:',
                warningText: 'Предупреждающий Текст:',
                companyName: 'Название Компании:',
                useCompanyImage: 'Использовать Изображение Вместо Названия',
                companyLogo: 'Логотип Компании:',
                deviceLogo: 'Логотип Устройства:',
                warningIcon: 'Значок Предупреждения:',
                customTextOptions: 'Параметры Пользовательского Текста:',
                useCustomText: 'Использовать Пользовательский Текст',
                header: 'Заголовок:',
                footer: 'Нижний Колонтитул:',
                backgroundColor: 'Цвет Фона:',
                textColor: 'Цвет Текста:',
                basicEffects: 'Основные Эффекты:',
                advancedEffects: 'Расширенные Эффекты:',
                additionalErrors: 'Дополнительные Ошибки:',
                screenErrors: 'Ошибки Экрана:',
                newEffects: 'Новые Эффекты:',
                textEffects: 'Эффекты Текста:',
                playAudio: 'Воспроизвести Предупреждающее Аудио',
                audioType: 'Тип Аудио:',
                voiceLanguage: 'Язык голоса будет соответствовать выбранному языку интерфейса',
                testAudio: 'Тест Аудио',
                randomSettings: 'Случайные Настройки',
                generate: 'Сгенерировать',
                download: 'Скачать',
                preview: 'Предпросмотр',
                scanlines: 'Линии Развертки',
                noise: 'Статический Шум',
                glitch: 'Эффект Глитча',
                blur: 'Размытие',
                vhsTrackingLines: 'Линии Отслеживания VHS',
                colorShift: 'Смещение Цветов RGB',
                crt: 'Кривизна CRT',
                vignette: 'Эффект Виньетки',
                deadPixels: 'Мертвые Пиксели',
                interlacing: 'Чересстрочная Развертка',
                verticalHold: 'Вертикальное Удержание',
                dustAndScratches: 'Пыль и Царапины',
                filmGrain: 'Зернистость Пленки',
                brokenScreen: 'Разбитый Экран',
                burnedPixels: 'Выгоревшие Пиксели',
                lcdBleed: 'Засветка LCD Подсветки',
                staticBands: 'Статические Полосы',
                flickering: 'Мерцание Экрана',
                ycbcrNoise: 'Артефакты Сжатия Цвета',
                pixelation: 'Пикселизация',
                mosaicEffect: 'Мозаичное Искажение',
                signalLoss: 'Потеря Сигнала',
                tearingEffect: 'Разрывы Экрана',
                digitalArtifacts: 'Артефакты Цифрового Сжатия',
                blackHoles: 'Трупные Дыры',
                memoryLoss: 'Потеря Памяти',
                dataCorruption: 'Повреждение Данных',
                blackSpots: 'Черные Пятна',
                linuxMode: 'Режим Linux',
                androidSafeMode: 'Безопасный Режим Android',
                factoryReset: 'Предупреждение о Сбросе до Заводских Настроек',
                powerFailure: 'Сбой Питания',
                vintageTv: 'Винтажный ТВ',
                raindrops: 'Капли Дождя на Экране',
                batteryLow: 'Низкий Заряд Батареи',
                textGlitch: 'Глитч Текста',
                boldText: 'Жирный Текст',
                textShadow: 'Тень Текста',
                none: 'Нет'
            }
        };

        function updateLanguageTexts() {
            // Implement language text updates
            console.log("Language updated to:", settings.language);
        }
        
        function getUIText(key) {
            return uiTranslations[uiLanguage.value][key] || key;
        }
        
        function changeUILanguage() {
            document.title = getUIText('title');
            
            setTimeout(() => {
                const event = new Event('uiLanguageChanged');
                document.dispatchEvent(event);
            }, 0);
        }
        
        function updateCanvasSize() {
            // Canvas sizing logic
            console.log("Canvas size updated");
        }
        
        function handleDeviceChange() {
            // Device change handler
            console.log("Device changed to:", settings.device);
        }
        
        function selectWarningIcon(index) {
            settings.selectedWarningIcon = index;
        }
        
        function handleCompanyLogoUpload(event) {
            // Company logo upload handler
            console.log("Company logo uploaded");
        }
        
        function handleLogoUpload(event) {
            // Logo upload handler
            console.log("Logo uploaded");
        }
        
        function getTranslatedText(textType) {
            // Translated text logic
            return "Translated text placeholder";
        }
        
        function generateAntiPiracy() {
            // Generate anti-piracy screen
            console.log("Generating anti-piracy screen");
        }
        
        function playWarningAudio() {
            // Play warning audio
            console.log("Playing warning audio");
        }
        
        function downloadImage() {
            // Download image logic
            console.log("Downloading image");
        }
        
        function generateRandomColor() {
            return '#' + Math.floor(Math.random()*16777215).toString(16);
        }
        
        function invertColor(hex) {
            hex = hex.replace('#', '');
            return '#' + (Number(`0x1${hex}`) ^ 0xFFFFFF).toString(16).substr(1).toUpperCase();
        }
        
        function generateRandomSettings() {
            // Random settings generation
            console.log("Generating random settings");
        }
        
        function hideNotification() {
            showNotification.value = false;
        }
        
        function hideGithubNotification() {
            showGithubNotification.value = false;
        }
        
        onMounted(() => {
            ctx.value = canvas.value.getContext('2d');
            updateCanvasSize();
            
            watch(() => settings.language, (newLanguage) => {
                settings.warningText = getTranslatedText('warningText');
                
                if (settings.customText.enabled) {
                    settings.customText.header = getTranslatedText('headerText');
                    settings.customText.footer = getTranslatedText('footerText');
                }
                
                generateAntiPiracy();
            });
            
            generateAntiPiracy();
            audioPlayer.value = document.getElementById('warningAudio');
            
            document.addEventListener('uiLanguageChanged', () => {
                // Update tab buttons
                document.querySelectorAll('.tab-btn').forEach(btn => {
                    const tabId = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
                    if (tabId === 'basic-settings') btn.textContent = getUIText('basic');
                    else if (tabId === 'advanced-settings') btn.textContent = getUIText('advanced');
                    else if (tabId === 'effects-settings') btn.textContent = getUIText('effects');
                    else if (tabId === 'audio-settings') btn.textContent = getUIText('audio');
                });
                
                // Update main headings
                document.querySelectorAll('h1').forEach(heading => {
                    if (heading.textContent.includes('Anti-Piracy Screen Generator')) {
                        heading.textContent = getUIText('title');
                    }
                });
                
                document.querySelectorAll('h2').forEach(heading => {
                    if (heading.textContent === 'Settings' || heading.textContent === getUIText('settings')) {
                        heading.textContent = getUIText('settings');
                    } else if (heading.textContent === 'Preview' || heading.textContent === getUIText('preview')) {
                        heading.textContent = getUIText('preview');
                    }
                });
                
                // Update all labels by their for attribute
                document.querySelectorAll('label').forEach(label => {
                    const forAttr = label.getAttribute('for');
                    if (forAttr === 'year') label.textContent = getUIText('year');
                    else if (forAttr === 'device') label.textContent = getUIText('device');
                    else if (forAttr === 'androidBrand') label.textContent = getUIText('androidBrand');
                    else if (forAttr === 'iosVersion') label.textContent = getUIText('iosVersion');
                    else if (forAttr === 'captureType') label.textContent = getUIText('captureType');
                    else if (forAttr === 'quality') label.textContent = getUIText('quality');
                    else if (forAttr === 'watermarkType') label.textContent = getUIText('watermarkType');
                    else if (forAttr === 'language') label.textContent = getUIText('language');
                    else if (forAttr === 'fontFamily') label.textContent = getUIText('fontFamily');
                    else if (forAttr === 'warningText') label.textContent = getUIText('warningText');
                    else if (forAttr === 'companyName') label.textContent = getUIText('companyName');
                    else if (forAttr === 'useCompanyImage') label.textContent = getUIText('useCompanyImage');
                    else if (forAttr === 'companyLogo') label.textContent = getUIText('companyLogo');
                    else if (forAttr === 'logo') label.textContent = getUIText('deviceLogo');
                    else if (forAttr === 'customText') label.textContent = getUIText('useCustomText');
                    else if (forAttr === 'customHeader') label.textContent = getUIText('header');
                    else if (forAttr === 'customFooter') label.textContent = getUIText('footer');
                    else if (forAttr === 'background') label.textContent = getUIText('backgroundColor');
                    else if (forAttr === 'textColor') label.textContent = getUIText('textColor');
                    else if (forAttr === 'playAudio') label.textContent = getUIText('playAudio');
                    else if (forAttr === 'audioType') label.textContent = getUIText('audioType');
                    else if (forAttr === 'uiLanguage') label.textContent = 'UI Language:';
                    // Handle checkbox labels for all effects
                    else if (forAttr === 'scanlines') label.textContent = getUIText('scanlines');
                    else if (forAttr === 'noise') label.textContent = getUIText('noise');
                    else if (forAttr === 'glitch') label.textContent = getUIText('glitch');
                    else if (forAttr === 'blur') label.textContent = getUIText('blur');
                    else if (forAttr === 'vhsTrackingLines') label.textContent = getUIText('vhsTrackingLines');
                    else if (forAttr === 'colorShift') label.textContent = getUIText('colorShift');
                    else if (forAttr === 'crt') label.textContent = getUIText('crt');
                    else if (forAttr === 'vignette') label.textContent = getUIText('vignette');
                    else if (forAttr === 'deadPixels') label.textContent = getUIText('deadPixels');
                    else if (forAttr === 'interlacing') label.textContent = getUIText('interlacing');
                    else if (forAttr === 'verticalHold') label.textContent = getUIText('verticalHold');
                    else if (forAttr === 'dustAndScratches') label.textContent = getUIText('dustAndScratches');
                    else if (forAttr === 'filmGrain') label.textContent = getUIText('filmGrain');
                    else if (forAttr === 'brokenScreen') label.textContent = getUIText('brokenScreen');
                    else if (forAttr === 'burnedPixels') label.textContent = getUIText('burnedPixels');
                    else if (forAttr === 'lcdBleed') label.textContent = getUIText('lcdBleed');
                    else if (forAttr === 'staticBands') label.textContent = getUIText('staticBands');
                    else if (forAttr === 'flickering') label.textContent = getUIText('flickering');
                    else if (forAttr === 'ycbcrNoise') label.textContent = getUIText('ycbcrNoise');
                    else if (forAttr === 'pixelation') label.textContent = getUIText('pixelation');
                    else if (forAttr === 'mosaicEffect') label.textContent = getUIText('mosaicEffect');
                    else if (forAttr === 'signalLoss') label.textContent = getUIText('signalLoss');
                    else if (forAttr === 'tearingEffect') label.textContent = getUIText('tearingEffect');
                    else if (forAttr === 'digitalArtifacts') label.textContent = getUIText('digitalArtifacts');
                    else if (forAttr === 'blackHoles') label.textContent = getUIText('blackHoles');
                    else if (forAttr === 'memoryLoss') label.textContent = getUIText('memoryLoss');
                    else if (forAttr === 'dataCorruption') label.textContent = getUIText('dataCorruption');
                    else if (forAttr === 'blackSpots') label.textContent = getUIText('blackSpots');
                    else if (forAttr === 'linuxMode') label.textContent = getUIText('linuxMode');
                    else if (forAttr === 'androidSafeMode') label.textContent = getUIText('androidSafeMode');
                    else if (forAttr === 'factoryReset') label.textContent = getUIText('factoryReset');
                    else if (forAttr === 'powerFailure') label.textContent = getUIText('powerFailure');
                    else if (forAttr === 'vintageTv') label.textContent = getUIText('vintageTv');
                    else if (forAttr === 'raindrops') label.textContent = getUIText('raindrops');
                    else if (forAttr === 'batteryLow') label.textContent = getUIText('batteryLow');
                    else if (forAttr === 'textGlitch') label.textContent = getUIText('textGlitch');
                    else if (forAttr === 'boldText') label.textContent = getUIText('boldText');
                    else if (forAttr === 'textShadow') label.textContent = getUIText('textShadow');
                });
                
                // Update section headers that don't have for attributes
                document.querySelectorAll('.control-group > label').forEach(label => {
                    const text = label.textContent.trim();
                    if (text === 'Warning Icon:' || text === getUIText('warningIcon')) {
                        label.textContent = getUIText('warningIcon');
                    } else if (text === 'Custom Text Options:' || text === getUIText('customTextOptions')) {
                        label.textContent = getUIText('customTextOptions');
                    } else if (text === 'Basic Effects:' || text === getUIText('basicEffects')) {
                        label.textContent = getUIText('basicEffects');
                    } else if (text === 'Advanced Effects:' || text === getUIText('advancedEffects')) {
                        label.textContent = getUIText('advancedEffects');
                    } else if (text === 'Additional Errors:' || text === getUIText('additionalErrors')) {
                        label.textContent = getUIText('additionalErrors');
                    } else if (text === 'Screen Errors:' || text === getUIText('screenErrors')) {
                        label.textContent = getUIText('screenErrors');
                    } else if (text === 'New Effects:' || text === getUIText('newEffects')) {
                        label.textContent = getUIText('newEffects');
                    } else if (text === 'Text Effects:' || text === getUIText('textEffects')) {
                        label.textContent = getUIText('textEffects');
                    }
                });
                
                // Update buttons
                document.querySelectorAll('button').forEach(btn => {
                    const text = btn.textContent.trim();
                    if (text === 'Test Audio' || text === getUIText('testAudio')) {
                        btn.textContent = getUIText('testAudio');
                    } else if (text === 'Random Settings' || text === getUIText('randomSettings')) {
                        btn.textContent = getUIText('randomSettings');
                    } else if (text === 'Generate' || text === getUIText('generate')) {
                        btn.textContent = getUIText('generate');
                    } else if (text === 'Download' || text === getUIText('download')) {
                        btn.textContent = getUIText('download');
                    }
                });
                
                // Update select options
                document.querySelectorAll('option').forEach(option => {
                    if (option.value === 'none' && (option.textContent === 'None' || option.textContent === getUIText('none'))) {
                        option.textContent = getUIText('none');
                    }
                });
                
                // Update specific text content
                const voiceMsg = document.querySelector('div[v-if="settings.playAudio && settings.audioType === \'voice\'"] p');
                if (voiceMsg) {
                    voiceMsg.textContent = getUIText('voiceLanguage');
                }
                
                // Update warning icon none option
                const noneSpan = document.querySelector('.warning-icon-option span');
                if (noneSpan && (noneSpan.textContent === 'None' || noneSpan.textContent === getUIText('none'))) {
                    noneSpan.textContent = getUIText('none');
                }
            });
        });
        
        return {
            canvas,
            audioPlayer,
            settings,
            uiLanguage,
            warningIcons,
            getUIText,
            changeUILanguage,
            updateLanguageTexts,
            handleDeviceChange,
            selectWarningIcon,
            handleCompanyLogoUpload,
            handleLogoUpload,
            generateAntiPiracy,
            playWarningAudio,
            downloadImage,
            generateRandomSettings,
            showNotification,
            hideNotification,
            showGithubNotification,
            hideGithubNotification
        };
    }
}).mount('#app');