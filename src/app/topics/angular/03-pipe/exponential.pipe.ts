import { Pipe, PipeTransform } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  CUSTOM PIPE WITH ARGUMENTS: EXPONENTIAL                                     ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Usage: {{ 2 | exponential:3 }}  →  8 (2^3)                                  ║
 * ║                                                                              ║
 * ║  Demonstrates:                                                               ║
 * ║  - Pipe with additional arguments                                            ║
 * ║  - transform(value, ...args) signature                                       ║
 * ║  - Arguments passed after colon: value | pipe:arg1:arg2                      ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Pipe({
  name: 'exponential'
})
export class ExponentialPipe implements PipeTransform {
  
  transform(value: number, exponent: number = 2): number {
    // TODO: Calculate value raised to the power of exponent
    return Math.pow(value, exponent);
  }
}

