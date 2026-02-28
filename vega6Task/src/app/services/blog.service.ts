import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  api = "http://localhost:5000/api/blog";

  constructor(private http: HttpClient) { }

  addBlog(data: any): Observable<any> {
    return this.http.post(this.api + "/addblog", data);
  }

  getAllBlog(): Observable<any> {
    return this.http.get(this.api + "/getAllBlog");
  }

  EditBlog(id: string, data: any): Observable<any> {
    return this.http.put(this.api + "/editblog/" + id, data);
  }

  DeleteBlog(id: string): Observable<any> {
    return this.http.delete(this.api + "/deleteBlog/" + id);
  }

  addComment(id: string, data: any): Observable<any> {
    return this.http.post(this.api + "/commentBlog/" + id, data);
  }

  addReply(blogId: string, commentId: string, Data: any): Observable<any> {
    return this.http.post(this.api + "/commentReplyBlog/" + blogId + '/' + commentId, Data);
  }
}
