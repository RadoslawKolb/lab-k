import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-list',
  imports: [
    RouterLink
  ],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  people!: Person[];

  constructor(
    private personLsService: PersonLs,
  ) {
  }

  ngOnInit(): void {
    this.people = this.personLsService.getAll();
  }

  loadPeople(): void {
    this.people = this.personLsService.getAll();
  }

  delete(index: number): void {
    if (confirm('Are you sure you want to delete this person?')) {
      this.personLsService.deletePerson(index);
      this.loadPeople();
    }
  }
}
