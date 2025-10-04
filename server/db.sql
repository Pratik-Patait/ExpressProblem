CREATE DATABASE shopping_cart ;




CREATE TABLE `shopping_cart`.`products` (
  `p_id` INT NOT NULL AUTO_INCREMENT,
  `p_name` VARCHAR(100) NOT NULL,
  `p_desc` VARCHAR(255) NULL,
  `p_qnty` INT NOT NULL,
  `p_price` DECIMAL(10,2) NOT NULL,
  `user_id` INT NULL,
  PRIMARY KEY (`p_id`),
  INDEX `user_id_idx` (`user_id` ASC) VISIBLE,
  CONSTRAINT `user_id`
    FOREIGN KEY (`user_id`)
    REFERENCES `shopping_cart`.`users` (`user_id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION);
