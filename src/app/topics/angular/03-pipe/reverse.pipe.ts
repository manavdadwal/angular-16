import { Pipe, PipeTransform } from '@angular/core';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  CUSTOM PIPE: REVERSE                                                        ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Usage: {{ 'Hello' | reverse }}  →  'olleH'                                  ║
 * ║                                                                              ║
 * ║  Steps to create custom pipe:                                                ║
 * ║  1. Import Pipe, PipeTransform from @angular/core                            ║
 * ║  2. Apply @Pipe decorator with name property                                 ║
 * ║  3. Implement PipeTransform interface                                        ║
 * ║  4. Add transform() method with value and optional arguments                 ║
 * ║  5. Declare pipe in module declarations array                                ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Pipe({
  name: 'reverse',
  pure: true // Pure by default - only re-evaluates when input reference changes
})
export class ReversePipe implements PipeTransform {
  
  transform(value: string): string {
    // TODO: Implement string reversal logic
    if (!value) return value;
    return value.split('').reverse().join('');
  }
}

