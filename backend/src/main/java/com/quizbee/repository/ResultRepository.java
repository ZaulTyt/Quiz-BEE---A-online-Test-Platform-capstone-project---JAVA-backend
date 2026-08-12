package com.quizbee.repository;

import com.quizbee.model.Result;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ResultRepository extends MongoRepository<Result, String> {
    List<Result> findByUserId(String userId);
    List<Result> findByTestId(String testId);
    boolean existsByUserIdAndTestId(String userId, String testId);
    List<Result> findAllByOrderByDateTakenDesc();
}