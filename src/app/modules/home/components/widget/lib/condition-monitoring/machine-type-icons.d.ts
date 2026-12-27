import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
/** Icon of a machine type for `<mat-icon [svgIcon]>`: a gear when it is not known. */
export declare const machineTypeIcon: (type?: string | null) => string;
/** Makes the drawings known to `<mat-icon>`. */
export declare const registerMachineTypeIcons: (registry: MatIconRegistry, sanitizer: DomSanitizer) => void;
