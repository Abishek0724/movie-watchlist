import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../movie-service';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css']
})
export class MovieListComponent implements OnInit {
  @Input() username = '';
  movies: any[] = [];
  newMovie = { title: '', genre: '', year: '' };

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.movieService.getMovies().subscribe(data => this.movies = data);
  }

  addMovie() {
    if (!this.newMovie.title || !this.newMovie.genre || !this.newMovie.year) return;
    this.movieService.addMovie(this.newMovie).subscribe(() => {
      this.newMovie = { title: '', genre: '', year: '' };
      this.loadMovies();
    });
  }

  deleteMovie(id: number) {
    this.movieService.deleteMovie(id).subscribe(() => this.loadMovies());
  }
}
