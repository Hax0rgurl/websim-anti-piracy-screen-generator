function generateRandomSettings() {
    const years = [1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020];
    const devices = ['VHS', 'DVD', 'Laserdisc', 'VCD', 'Blu-ray', 'TV', 'Game Console', 'Android', 'iOS'];
    const androidBrands = ['Samsung', 'LG', 'Motorola', 'Xiaomi', 'OnePlus', 'Google', 'Huawei'];
    const iosVersions = ['iOS 7', 'iOS 10', 'iOS 13', 'iOS 15', 'iOS 17'];
    const qualities = ['high', 'medium', 'low', 'terrible'];
    const watermarkTypes = ['none', 'bandicam', 'hypercam'];
    const warningTexts = [
        'WARNING: Federal law provides severe civil and criminal penalties for the unauthorized reproduction, distribution, or exhibition of copyrighted motion pictures, video tapes, DVDs, or video discs.',
        'This content is protected by copyright laws. Unauthorized duplication, distribution, or use is strictly prohibited and may result in criminal prosecution.',
        'WARNING: For private home use only. Any unauthorized public performance, copying or use is strictly prohibited and may result in legal consequences.',
        'THIS CONTENT IS LICENSED FOR HOME USE ONLY. Any public performance, copying or other use is strictly prohibited. All rights reserved.'
    ];
    const companies = ['Universal', 'Warner Bros', 'Sony Pictures', 'Paramount', 'Disney', 'Columbia', '20th Century Fox'];
    
    settings.year = years[Math.floor(Math.random() * years.length)];
    settings.device = devices[Math.floor(Math.random() * devices.length)];
    settings.androidBrand = androidBrands[Math.floor(Math.random() * androidBrands.length)];
    settings.iosVersion = iosVersions[Math.floor(Math.random() * iosVersions.length)];
    settings.captureType = ['Screenshot', 'Camera', 'Screen', 'VHS Recording'][Math.floor(Math.random() * 4)];
    settings.quality = qualities[Math.floor(Math.random() * qualities.length)];
    settings.watermarkType = watermarkTypes[Math.floor(Math.random() * watermarkTypes.length)];
    settings.warningText = warningTexts[Math.floor(Math.random() * warningTexts.length)];
    settings.companyName = companies[Math.floor(Math.random() * companies.length)];
    settings.selectedWarningIcon = Math.floor(Math.random() * (warningIcons.length + 1)) - 1;
    
    // Set appropriate device-specific settings
    if (settings.device === 'Android') {
        settings.androidBrand = androidBrands[Math.floor(Math.random() * androidBrands.length)];
    } else if (settings.device === 'iOS') {
        settings.iosVersion = iosVersions[Math.floor(Math.random() * iosVersions.length)];
    }
    
    // Random colors with a bias towards warning colors
    if (Math.random() > 0.7) {
        settings.backgroundColor = '#000000';
        settings.textColor = '#ffffff';
    } else if (Math.random() > 0.7) {
        settings.backgroundColor = '#0000aa';
        settings.textColor = '#ffffff';
    } else if (Math.random() > 0.7) {
        settings.backgroundColor = '#aa0000';
        settings.textColor = '#ffffff';
    } else {
        settings.backgroundColor = generateRandomColor();
        settings.textColor = invertColor(settings.backgroundColor);
    }
    
    // Random effects
    settings.effects.scanlines = Math.random() > 0.5;
    settings.effects.noise = Math.random() > 0.3;
    settings.effects.glitch = Math.random() > 0.7;
    settings.effects.blur = Math.random() > 0.7;
    settings.effects.vhsTrackingLines = Math.random() > 0.7;
    settings.effects.colorShift = Math.random() > 0.7;
    settings.effects.crt = Math.random() > 0.7;
    settings.effects.vignette = Math.random() > 0.7;
    settings.effects.deadPixels = Math.random() > 0.7;
    settings.effects.interlacing = Math.random() > 0.7;
    settings.effects.verticalHold = Math.random() > 0.7;
    settings.effects.dustAndScratches = Math.random() > 0.7;
    settings.effects.filmGrain = Math.random() > 0.7;
    settings.effects.brokenScreen = Math.random() > 0.8;
    settings.effects.burnedPixels = Math.random() > 0.8;
    settings.effects.lcdBleed = Math.random() > 0.8;
    settings.effects.staticBands = Math.random() > 0.8;
    settings.effects.flickering = Math.random() > 0.8;
    settings.effects.ycbcrNoise = Math.random() > 0.8;
    settings.effects.pixelation = Math.random() > 0.8;
    settings.effects.mosaicEffect = Math.random() > 0.8;
    settings.effects.signalLoss = Math.random() > 0.8;
    settings.effects.tearingEffect = Math.random() > 0.8;
    settings.effects.digitalArtifacts = Math.random() > 0.8;
    settings.effects.blackHoles = Math.random() > 0.8;
    settings.effects.memoryLoss = Math.random() > 0.8;
    settings.effects.dataCorruption = Math.random() > 0.8;
    
    // Generate with new settings
    generateAntiPiracy();
}