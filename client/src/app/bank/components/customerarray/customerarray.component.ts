import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerTS } from '../../types/tstypes/Customerts';
 
@Component({
  selector: 'app-customerarray',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customerarray.component.html',
  styleUrls: ['./customerarray.component.css']
})
export class CustomerarrayComponent {
 
  customers: CustomerTS[] = [
    new CustomerTS(
      "John Doe",
      "john@example.com",
      "john_doe",
      "DemoPass123",
      "user",
      "1"
    ),
 
    new CustomerTS(
      "Alice Smith",
      "alice@example.com",
      "alice_smith",
      "DemoPass456",
      "admin",
      "2"
    ),
 
    new CustomerTS(
      "Bob Wilson",
      "bob@example.com",
      "bob_wilson",
      "DemoPass789",
      "user",
      "3"
    )
  ];
 
  compactJson(value: string): string {
    return JSON.stringify(JSON.parse(value));
  }
}