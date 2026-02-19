-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: elearning_db
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) NOT NULL,
  `email` varchar(255) NOT NULL,
  `first_name` varchar(255) NOT NULL,
  `is_active` bit(1) DEFAULT NULL,
  `last_name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('ADMIN','TEACHER','STUDENT') NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK_6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (6,'2026-01-17 13:45:41.646717','aniket@gmail.com','Abhishek',_binary '','Vishwakarma','$2a$10$IgTlLjs/N/FtYsMO4shmj.OLxWXAE5.x6jjOhOCKbHwCHMEs9Jeze','STUDENT','2026-01-17 13:45:41.646717'),(7,'2026-01-17 13:52:48.042773','abhivishwakarma8621@gmail.com','Abhishek',_binary '','Vishwakarma','$2a$10$EpW21rtXTqxwSWbc7IbKJuNjkuu9jteFrlGl3QOKEXMTDyWWaxGgC','TEACHER','2026-01-17 13:52:48.042773'),(8,'2026-01-17 13:53:23.099829','a@gmail.com','Abhishek',_binary '','Vishwakarma','$2a$10$P7TROErGkxprDTqz9QSpCOJbd.ckCV.5dSvkD1IqQ73ae0mcc4J1q','ADMIN','2026-01-17 13:53:23.099829'),(9,'2026-01-17 14:11:14.317178','C@gmail.com','aniket',_binary '','aniket','$2a$10$pr25/9u9.2rZIujk67SI4OQH4j7tNuOJR.5mHk6fRg2k5e50BGOCG','TEACHER','2026-01-17 14:11:14.317178'),(10,'2026-01-17 14:12:24.410203','m@gmail.com','Abhishek',_binary '','Vishwakarma','$2a$10$7uhEpu..30.QXhmREBdomeiRsmYrJTIsAAsPq6QMOvKfKSWj3R0au','ADMIN','2026-01-17 14:12:24.410203'),(11,'2026-01-17 15:16:39.879747','p@gmail.com','abhi',_binary '','abhi','$2a$10$MZvWxheOElXA04aKIIplEOCecTuWDQRBP89fJEsYMgHHLQ452dedm','ADMIN','2026-01-17 15:16:39.879747'),(12,'2026-01-17 16:00:07.433548','admin@gmail.com','admin',_binary '','admin','$2a$10$iHHzHg6Ac.sOUwA6Ge3S6.oSqQbKfC3uLUUDRuMwnkxFJ4f0vz1US','ADMIN','2026-01-17 16:00:07.433548'),(13,'2026-01-18 12:40:25.947447','raj@gmail.com','Raj',_binary '','Raj','$2a$10$SEun86L16ozzYx9BJ2K0F.DDeVJpTgmiO29iRL4xii6KAVA7IuIha','STUDENT','2026-01-18 12:40:25.947447'),(14,'2026-01-18 20:35:27.802577','z@g','a',_binary '','a','$2a$10$ck7XHWX/VwiYkO2l.oqfg.0.y663DhaqrMnOia3IU4QFPZ1CPNbQO','STUDENT','2026-01-18 20:35:27.802577'),(15,'2026-01-19 08:38:20.297203','n@g','n',_binary '','n','$2a$10$5kivz7fudi8Qujhk968c6OwP6csgNuJIC7lsJFVIC59yWFr8PYeKG','TEACHER','2026-01-19 08:38:20.297203'),(16,'2026-01-19 09:38:07.841255','hanuman@gmail.com','hanuman',_binary '','hanuman','$2a$10$6gHfIMFK/CLrRVpFG1Q31.DuCPG8zlyq.oUvgdOVh8DYkT0O5EIb6','STUDENT','2026-01-19 09:38:07.841255'),(17,'2026-01-19 09:39:27.737726','hanumann@gmail.com','Hanuman',_binary '','Hanuman','$2a$10$aHKjcArnYvOhFtZhxmQiXO.57SpgIjWmyYvpGoGg2Oaby1PSyb2N.','STUDENT','2026-01-19 09:39:27.737726'),(18,'2026-01-19 09:41:24.194699','sauabh@gmail.com','saurabh',_binary '','saurabh','$2a$10$ZmjOThKbNA9Bwwg2Wucbq.vWpJVyCtMM//jksR6b3zi3O1fvwNy0u','TEACHER','2026-01-19 09:41:24.194699');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-19 12:03:03
