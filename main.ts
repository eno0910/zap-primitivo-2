enum RadioMessage {
    message1 = 49434,
    OLA = 49891,
    OLA2 = 55400,
    TCHAU2 = 33605,
    TCHAU = 50145,
    OLA3 = 33569,
    TCHAU3 = 55397,
    OLA4 = 9592,
    TCHAU4 = 39420,
    OLA5 = 39251,
    TCHAU5 = 9480,
    TCHAU6 = 34168,
    OLA6 = 7420
}
radio.onReceivedMessage(RadioMessage.TCHAU3, function () {
    basic.showString("TALVEZ")
    basic.pause(100)
    basic.clearScreen()
})
input.onGesture(Gesture.TiltLeft, function () {
    radio.sendMessage(RadioMessage.OLA5)
    basic.showIcon(IconNames.Sad)
    basic.clearScreen()
})
input.onButtonPressed(Button.A, function () {
    radio.sendMessage(RadioMessage.OLA)
    basic.showString("SIM")
})
radio.onReceivedMessage(RadioMessage.TCHAU6, function () {
    basic.showIcon(IconNames.Happy)
    basic.clearScreen()
})
radio.onReceivedMessage(RadioMessage.TCHAU5, function () {
    basic.showIcon(IconNames.Sad)
    basic.clearScreen()
})
radio.onReceivedMessage(RadioMessage.TCHAU2, function () {
    basic.showString("NAO")
    basic.pause(100)
    basic.clearScreen()
})
radio.onReceivedMessage(RadioMessage.TCHAU, function () {
    basic.showString("SIM")
    basic.pause(100)
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    radio.sendMessage(RadioMessage.OLA3)
    basic.showString("TALVEZ")
})
input.onButtonPressed(Button.B, function () {
    radio.sendMessage(RadioMessage.OLA2)
    basic.showString("NAO")
})
input.onGesture(Gesture.TiltRight, function () {
    radio.sendMessage(RadioMessage.OLA6)
    basic.showIcon(IconNames.Happy)
    basic.clearScreen()
})
basic.showString("ZAP")
basic.forever(function () {
    radio.setGroup(17)
})
