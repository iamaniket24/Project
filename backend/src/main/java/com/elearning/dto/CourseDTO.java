package com.elearning.dto;

import com.elearning.entity.Course;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CourseDTO {
    private Long id;
    private String title;
    private String description;
    private String category;
    private String imageUrl;
    private Double price;
    private Integer durationHours;
    private String teacherName;
    private Long teacherId;
    private LocalDateTime createdAt;
    private Integer enrolledCount;

    public static CourseDTO fromEntity(Course course) {
        return CourseDTO.builder()
                .id(course.getId())
                .title(course.getTitle())
                .description(course.getDescription())
                .category(course.getCategory())
                .imageUrl(course.getImageUrl())
                .price(course.getPrice())
                .durationHours(course.getDurationHours())
                .teacherName(course.getTeacher().getFirstName() + " " + course.getTeacher().getLastName())
                .teacherId(course.getTeacher().getId())
                .createdAt(course.getCreatedAt())
                .enrolledCount(course.getEnrolledStudents().size())
                .build();
    }
}
