led.enable(false)
basic.forever(function () {
    if (ModuleWorld_Digital.PIR(ModuleWorld_Digital.mwDigitalNum.P0P1, ModuleWorld_Digital.enPIR.OPIR)) {
        music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Dadadadum), music.PlaybackMode.LoopingInBackground)
    }
})
