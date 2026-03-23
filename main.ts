/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Aden Hughes
 * Created on: Mar 23 2026
 * This program finds distance using sonar
*/

// variables
let distanceToObject: number = 0

// set up 
basic.showIcon(IconNames.Happy)

// find distance using sonar
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    distanceToObject = sonar.ping(
        DigitalPin.P1,
        DigitalPin.P2,
        PingUnit.Centimeters
    )
    basic.showString(distanceToObject + ' cm')
    basic.showIcon(IconNames.Happy)
})
