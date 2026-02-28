import { Component } from '@angular/core';
import { BlogService } from '../services/blog.service';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.css']
})
export class BlogListComponent {

  blogs: any[] = [];
  blogForm: FormGroup;
  selectedFile!: File;

  selectedBlogId: string | null = null;
  isEditMode: boolean = false;

  selectedBlog: any;
  selectedBlogForComment: any = null;
  commentText: string = '';
  replyText: string = '';

  constructor(private fb: FormBuilder, private blogservice: BlogService, private toastr: ToastrService) {
    this.blogForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      image: [null, Validators.required]
    });
  }


  ngOnInit() {
    this.getAllblogList()
  }

  onFileSelect(event: any) {
    const file = event.target.files?.[0];

    if (file) {
      this.selectedFile = file;
      this.blogForm.patchValue({
        image: file
      });
    }
  }

  addBlog() {

    if (this.blogForm.valid) {

      const formData = new FormData();

      formData.append('title', this.blogForm.get('title')?.value);
      formData.append('description', this.blogForm.get('description')?.value);
      formData.append('image', this.selectedFile);

      this.blogservice.addBlog(formData).subscribe({
        next: (res: any) => {
          this.toastr.success("Blog Added successfully", 'Success');
          this.blogForm.reset();
          this.getAllblogList()
        },
        error: (err) => {
          console.error(err);
          this.toastr.error(err.error.msg, 'Error');
        }
      });

    } else {
      this.blogForm.markAllAsTouched();
    }

  }

  getAllblogList() {
    this.blogservice.getAllBlog().subscribe({
      next: (res: any) => {
        this.blogs = res.data
      },
      error: (err) => {
        console.error(err);
      }
    })
  }

  deleteBlog(id: any) {
    if (confirm("Are you sure you want to delete this blog?")) {
      this.blogservice.DeleteBlog(id).subscribe({
        next: (res) => {
          this.toastr.success("Delete Blog Successfully")
          this.getAllblogList()
        },
        error: (err) => {
          console.error(err);
        }
      })
    }
  }

  Edit(data: any) {
    this.isEditMode = true;
    this.selectedBlogId = data._id;

    this.blogForm.patchValue({
      title: data.title,
      description: data.description,
      image: null
    });
  }

  updateBlog() {
    if (!this.selectedBlogId) {
      this.toastr.error("Invalid Blog ID", "Error");
      return;
    }
    if (this.blogForm.invalid) {
      this.blogForm.markAllAsTouched();
      this.toastr.error("pls fill all Fields", "Error");
      return;
    }
    const formData = new FormData();

    formData.append('title', this.blogForm.get('title')?.value);
    formData.append('description', this.blogForm.get('description')?.value);

    // 🔥 Image Optional in Update
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }
    this.blogservice.EditBlog(this.selectedBlogId, formData).subscribe({
      next: (res: any) => {

        this.toastr.success("Blog Updated Successfully", "Success");

        this.blogForm.reset();
        formData.append('image', '');
        this.getAllblogList();

      },
      error: (err) => {
        this.toastr.error(err.error?.msg || "Update Failed", "Error");
      }
    });
  }

  viewBlog(blog: any) {
    this.selectedBlog = blog;
    console.log(this.selectedBlog, "this.selectedBlog")
  }

  CommentBlog(blog: any) {
    this.selectedBlogForComment = blog;
  }


  addComment() {

    if (!this.commentText.trim()) return;

    this.blogservice.addComment(
      this.selectedBlogForComment._id,
      {
        message: this.commentText
      }
    ).subscribe(() => {

      this.selectedBlogForComment.comments.push({
        message: this.commentText,
        replies: []
      });

      this.commentText = '';
    });

  }


  addReply(commentId: string) {

    if (!this.replyText.trim()) return;

    this.blogservice.addReply(
      this.selectedBlogForComment._id,
      commentId,
      {
        message: this.replyText
      }
    ).subscribe(() => {

      const comment = this.selectedBlogForComment.comments
        .find((c: any) => c._id === commentId);

      comment.replies.push({
        message: this.replyText
      });

      this.replyText = '';
    });

  }


}
