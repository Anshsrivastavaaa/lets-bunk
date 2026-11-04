# Machine Learning Practical Viva – Complete Quick Notes

## Experiment 1: Feature Engineering

Aim: To clean and prepare a dataset before applying machine learning algorithms.

1\. What is feature engineering?

Feature engineering is the process of converting raw data into useful features so that machine learning models can understand it better.

2\. What are missing values?

Missing values are empty or unavailable values in a dataset.

3\. How do you handle missing values?

- Mean: For numerical data.
- Median: For numerical data with outliers.
- Mode: For categorical data.
- Drop: Remove rows or columns when appropriate.

4\. What is encoding?

Encoding converts categorical data into numerical values.

Types:

- Label Encoding: Assigns numbers to categories.
- One-Hot Encoding: Creates separate columns for categories.

5\. What is feature scaling?

Feature scaling brings numerical features to a similar scale.

Types:

- Standardization: Mean = 0 and standard deviation = 1.
- Normalization: Usually scales values between 0 and 1.

6\. Why is feature engineering important?

It improves data quality and helps machine learning models perform better.

7\. Which Python libraries are used?

Pandas, NumPy and Scikit-learn.

## Experiment 2: Dimensionality Reduction – PCA and LDA

Aim: To reduce the number of features while preserving useful information.

1\. What is dimensionality reduction?

It is the process of reducing the number of features in a dataset.

2\. What is PCA?

PCA stands for Principal Component Analysis. It reduces dimensions by finding directions that preserve maximum variance in the data.

3\. What is LDA?

LDA stands for Linear Discriminant Analysis. It reduces dimensions by finding directions that best separate different classes.

4\. Difference between PCA and LDA?

| PCA                               | LDA                                                  |
| --------------------------------- | ---------------------------------------------------- |
| Unsupervised                      | Supervised                                           |
| Does not use class labels         | Uses class labels                                    |
| Maximizes variance                | Maximizes class separation                           |
| Used for dimensionality reduction | Used for classification and dimensionality reduction |

5\. What is a principal component?

A principal component is a new feature formed by combining the original features.

6\. Why do we use PCA?

- Reduces features.
- Reduces computation time.
- Removes redundancy.
- Helps visualize high-dimensional data.

7\. What is explained variance?

It tells us how much information or variation is retained by the selected principal components.

Remember: PCA focuses on maximum variance, while LDA focuses on maximum class separation.

## Experiment 3: Multiple Linear Regression

Aim: To predict a continuous numerical value using multiple independent variables.

1\. What is regression?

Regression is a supervised machine learning technique used to predict continuous numerical values.

2\. What is Linear Regression?

It establishes a linear relationship between input variables and an output variable.

3\. What is Multiple Linear Regression?

It predicts one dependent variable using two or more independent variables.

Example: Predicting house prices using:

- Area
- Number of bedrooms
- Location
- Age of the house

4\. What is the equation?

\\[ Y=b_0+b_1X_1+b_2X_2+\cdots+b_nX_n \\]

Where:

- Y = Predicted output
- X = Independent variables
- b₀ = Intercept
- b = Coefficients

5\. What is MSE?

Mean Squared Error measures the average squared difference between actual and predicted values.

6\. What is RMSE?

Root Mean Squared Error is the square root of MSE. It is expressed in the same unit as the target variable.

7\. What is R² score?

R² measures how much variation in the target variable is explained by the model.

- 1 = Perfect fit.
- 0 = No improvement over predicting the mean.
- Negative = Worse than predicting the mean.

8\. Which library is used?

Scikit-learn.

## Experiment 4: Polynomial Regression

Aim: To understand nonlinear relationships using different polynomial degrees.

1\. What is Polynomial Regression?

It is a regression technique that models nonlinear relationships using polynomial terms.

2\. Why do we use it?

When the relationship between input and output is curved rather than a straight line.

3\. What is polynomial degree?

It represents the highest power of the input variable.

Example:

Degree 1:

\\[ y=b_0+b_1x \\]

Degree 2:

\\[ y=b_0+b_1x+b_2x^2 \\]

Degree 3:

\\[ y=b_0+b_1x+b_2x^2+b_3x^3 \\]

4\. What happens when degree increases?

The model becomes more complex and can fit more complicated patterns.

5\. What is overfitting?

When a model learns the training data too closely, including noise, and performs poorly on unseen data.

6\. What is underfitting?

When a model is too simple to learn the actual pattern in the data.

7\. What is the bias-variance trade-off?

It is the balance between underfitting and overfitting.

- High bias = Underfitting.
- High variance = Overfitting.

Remember: Higher polynomial degree does not always mean better performance.

## Experiment 5: Ridge and Lasso Regression

Aim: To apply regularization techniques and reduce overfitting.

1\. What is regularization?

Regularization is a technique used to prevent overfitting by adding a penalty to the model's loss function.

2\. What is Ridge Regression?

Ridge Regression uses L2 regularization. It reduces the size of coefficients but generally does not make them exactly zero.

3\. What is Lasso Regression?

Lasso Regression uses L1 regularization. It can make some coefficients exactly zero.

4\. Difference between Ridge and Lasso?

| Ridge                         | Lasso                      |
| ----------------------------- | -------------------------- |
| L2 regularization             | L1 regularization          |
| Reduces coefficients          | Can eliminate features     |
| Keeps all features generally  | Performs feature selection |
| Useful with multicollinearity | Useful for sparse models   |

5\. What is multicollinearity?

When two or more independent variables are highly correlated with each other.

6\. What is the purpose of the alpha parameter?

Alpha controls the strength of regularization.

- High alpha = Stronger penalty.
- Low alpha = Weaker penalty.

7\. Why is regularization important?

It controls model complexity and helps reduce overfitting.

## Experiment 6: Logistic Regression

Aim: To perform binary classification using Logistic Regression.

1\. What is classification?

Classification is a supervised learning technique used to predict categories or classes.

2\. What is Logistic Regression?

Logistic Regression is a classification algorithm used to predict the probability of a class.

3\. What is binary classification?

Classification involving only two classes.

Example:

- Spam / Not Spam
- Yes / No
- Pass / Fail

4\. What is the Sigmoid function?

It converts the output into a probability between 0 and 1.

\\[ \sigma(x)=\frac{1}{1+e^{-x}} \\]

5\. What is a confusion matrix?

It is a table used to evaluate classification performance.

Confusion Matrix

# TP

True Positive

Correct positive prediction

# FP

False Positive

Incorrect positive prediction

# FN

False Negative

Incorrect negative prediction

# TN

True Negative

Correct negative prediction

6\. What is Precision?

Out of all positive predictions, how many were actually positive?

\\[ Precision=\frac{TP}{TP+FP} \\]

7\. What is Recall?

Out of all actual positive cases, how many were correctly identified?

\\[ Recall=\frac{TP}{TP+FN} \\]

8\. What is F1-score?

It is the harmonic mean of precision and recall.

\\[ F1=2\frac{Precision\times Recall}{Precision+Recall} \\]

## Experiment 7: Support Vector Machine (SVM)

Aim: To classify data using linear and nonlinear kernels.

1\. What is SVM?

Support Vector Machine is a supervised learning algorithm used mainly for classification.

2\. What is a hyperplane?

A hyperplane is a decision boundary that separates different classes.

3\. What are support vectors?

They are the closest data points to the decision boundary. They help determine the position of the hyperplane.

4\. What is margin?

The distance between the decision boundary and the nearest data points.

5\. What are kernels?

Kernels help SVM handle nonlinear data by representing it in a different feature space.

6\. Types of kernels?

- Linear Kernel: For linearly separable data.
- Polynomial Kernel: For polynomial relationships.
- RBF Kernel: For complex nonlinear patterns.
- Sigmoid Kernel: Uses a sigmoid-shaped similarity function.

7\. Difference between linear and nonlinear SVM?

Linear SVM uses a straight decision boundary, while nonlinear SVM can create curved decision boundaries.

8\. What is the C parameter?

C controls the penalty for classification errors.

9\. Why do we use SVM?

It works well with high-dimensional data and can handle both linear and nonlinear classification.

## Experiment 8: K-Means Clustering

Aim: To group similar data points into clusters.

1\. What is clustering?

Clustering is an unsupervised learning technique that groups similar data points together.

2\. What is K-Means?

K-Means is an unsupervised algorithm that divides data into K clusters based on similarity.

3\. What is K in K-Means?

K represents the number of clusters.

4\. Explain the working of K-Means.

1. Choose the number of clusters K.
2. Initialize K centroids.
3. Assign each point to its nearest centroid.
4. Recalculate the centroids.
5. Repeat until clusters stop changing significantly.

5\. What is a centroid?

The center point or mean position of a cluster.

6\. What is the Elbow Method?

It helps find the optimal number of clusters by plotting the number of clusters against WCSS.

7\. What is WCSS?

Within-Cluster Sum of Squares measures the squared distance between data points and their cluster centroids.

8\. What is the Silhouette Score?

It measures how well a data point fits within its cluster compared with other clusters.

Its value ranges from -1 to +1.

- +1 = Well-clustered.
- 0 = Overlapping clusters.
- -1 = Possibly incorrectly clustered.

9\. Is K-Means supervised or unsupervised?

Unsupervised learning.

## Experiment 9: DBSCAN Clustering

Aim: To identify clusters based on density and detect noise points.

1\. What is DBSCAN?

DBSCAN stands for Density-Based Spatial Clustering of Applications with Noise.

It groups closely packed data points and identifies outliers.

2\. What is the difference between K-Means and DBSCAN?

| K-Means                          | DBSCAN                             |
| -------------------------------- | ---------------------------------- |
| Centroid-based                   | Density-based                      |
| Requires K                       | No need to specify K               |
| Sensitive to outliers            | Can identify noise                 |
| Works best with compact clusters | Can find irregular-shaped clusters |

3\. What are the two main parameters?

- Epsilon (eps): Maximum neighborhood distance.
- MinPts: Minimum number of points needed to form a dense region.

4\. What are the three types of points in DBSCAN?

1. Core Point: Has at least MinPts points in its neighborhood.
2. Border Point: Near a core point but does not have enough neighbors itself.
3. Noise Point: Does not belong to any cluster.

5\. What is the advantage of DBSCAN?

It can detect outliers and identify clusters of different shapes.

6\. What is its limitation?

It struggles when clusters have significantly different densities.

## Experiment 10: Ensemble Learning – Random Forest and Boosting

Aim: To improve model performance by combining multiple models.

1\. What is Ensemble Learning?

Ensemble learning combines multiple machine learning models to produce better predictions.

2\. What is Random Forest?

Random Forest is an ensemble algorithm that combines multiple decision trees to improve prediction accuracy.

3\. How does Random Forest work?

1. Takes random samples of training data.
2. Builds multiple decision trees.
3. Combines their predictions.
4. Uses majority voting for classification and averaging for regression.

4\. What is Boosting?

Boosting combines weak learners sequentially, where each new learner focuses on correcting previous errors.

5\. Difference between Bagging and Boosting?

| Bagging                                       | Boosting                             |
| --------------------------------------------- | ------------------------------------ |
| Models train independently, often in parallel | Models train sequentially            |
| Reduces variance                              | Often reduces bias                   |
| Example: Random Forest                        | Example: AdaBoost, Gradient Boosting |

6\. What is a decision tree?

A tree-like model that makes decisions based on feature conditions.

7\. What is a baseline model?

A simple model used as a reference to compare the performance of more advanced models.

8\. Why is Random Forest better than a single decision tree?

It generally reduces overfitting and provides more stable predictions.

## Experiment 11: Reinforcement Learning – Q-Learning

Aim: To learn the optimal action through rewards and penalties.

1\. What is Reinforcement Learning?

It is a type of machine learning where an agent learns by interacting with an environment and receiving rewards or penalties.

2\. What is an agent?

The learner or decision-maker.

3\. What is an environment?

The surroundings in which the agent operates.

4\. What is a reward?

Feedback received by the agent after performing an action.

5\. What is Q-Learning?

Q-Learning is a model-free reinforcement learning algorithm that learns the best action for each state.

6\. What is a Q-Table?

A table that stores the expected future rewards for each state-action pair.

7\. What is the Q-Learning formula?

\\[ Q(s,a)\leftarrow Q(s,a)+ \alpha[r+\gamma\max Q(s',a')-Q(s,a)] \\]

Where:

- Q = Quality or value of an action.
- s = Current state.
- a = Current action.
- r = Reward.
- α = Learning rate.
- γ = Discount factor.
- s' = Next state.

8\. What is Exploration?

Trying new actions to discover better rewards.

9\. What is Exploitation?

Choosing the best-known action to get maximum reward.

10\. What is the Epsilon-Greedy strategy?

It balances exploration and exploitation by choosing random actions with probability epsilon and the best-known action otherwise.

11\. What is an optimal policy?

A strategy that tells the agent which action to take in each state to maximize expected long-term reward.

# Part 2: Most Important General Viva Questions

These questions can be asked from almost any experiment.

| Question                       | Short answer                                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| What is Machine Learning?      | A branch of AI that enables computers to learn from data.                               |
| What is AI?                    | Artificial Intelligence makes machines perform tasks requiring human-like intelligence. |
| What is a dataset?             | A collection of data used for analysis and model training.                              |
| What is a feature?             | An input variable used for prediction.                                                  |
| What is a target?              | The output variable we want to predict.                                                 |
| What is training data?         | Data used to train the model.                                                           |
| What is testing data?          | Data used to evaluate the trained model.                                                |
| What is overfitting?           | Model performs well on training data but poorly on unseen data.                         |
| What is underfitting?          | Model fails to learn important patterns.                                                |
| What is supervised learning?   | Learning using labelled data.                                                           |
| What is unsupervised learning? | Learning using unlabelled data.                                                         |
| What is classification?        | Predicting categories.                                                                  |
| What is regression?            | Predicting continuous values.                                                           |
| What is accuracy?              | Correct predictions divided by total predictions.                                       |
| What is a model?               | A learned mathematical representation of data.                                          |
| What is an outlier?            | A data point significantly different from other observations.                           |
| What is cross-validation?      | A technique to evaluate a model using multiple data splits.                             |
| What is Scikit-learn?          | A Python library for machine learning.                                                  |

# Part 3: Python Practical Viva Questions

Your examiner may ask you about the Python functions used in your experiments.

| Function / Library        | Purpose                                          |
| ------------------------- | ------------------------------------------------ |
| `import pandas as pd`     | Import Pandas for data handling.                 |
| `import numpy as np`      | Import NumPy for numerical operations.           |
| `pd.read_csv()`           | Read a CSV dataset.                              |
| `df.head()`               | Display first five rows.                         |
| `df.info()`               | Display dataset information.                     |
| `df.describe()`           | Display statistical summary.                     |
| `df.isnull().sum()`       | Count missing values.                            |
| `df.dropna()`             | Remove missing-value rows.                       |
| `df.fillna()`             | Fill missing values.                             |
| `train_test_split()`      | Split data into training and testing sets.       |
| `fit()`                   | Train a model or learn preprocessing parameters. |
| `predict()`               | Predict output using a trained model.            |
| `transform()`             | Apply a learned transformation.                  |
| `fit_transform()`         | Learn and apply a transformation.                |
| `StandardScaler()`        | Standardize numerical features.                  |
| `LabelEncoder()`          | Encode categorical labels.                       |
| `confusion_matrix()`      | Generate confusion matrix.                       |
| `classification_report()` | Display precision, recall and F1-score.          |
| `mean_squared_error()`    | Calculate MSE.                                   |
| `r2_score()`              | Calculate R² score.                              |

# Part 4: Datasets You Should Know

The examiner might ask: "Which dataset did you use and why?"

Here are suitable open-access datasets for these experiments.

| Experiment                 | Suitable dataset                     |
| -------------------------- | ------------------------------------ |
| Feature Engineering        | Titanic                              |
| PCA and LDA                | Wine dataset                         |
| Multiple Linear Regression | California Housing                   |
| Polynomial Regression      | Diabetes or synthetic nonlinear data |
| Ridge and Lasso            | Diabetes dataset                     |
| Logistic Regression        | Breast Cancer Wisconsin              |
| SVM                        | Iris or Breast Cancer                |
| K-Means                    | Mall Customers                       |
| DBSCAN                     | Mall Customers                       |
| Ensemble Learning          | Breast Cancer or Titanic             |
| Q-Learning                 | Grid World or Tic-Tac-Toe            |

# Part 5: Rapid-Fire Test – Check Your Preparation

Try answering these questions without looking at the notes. These are the kinds of questions an external examiner may ask.

10 Viva MCQs

0/10 answered

1\. Which algorithm is used for dimensionality reduction by maximizing variance?

LDA

PCA

K-Means

DBSCAN



2\. Which regression technique can make coefficients exactly zero?

Ridge

Linear

Lasso

Polynomial



3\. Which metric is the square root of MSE?

R²

RMSE

MAE

Precision



4\. Which algorithm identifies noise points?

K-Means

Linear Regression

DBSCAN

PCA



5\. Which algorithm uses support vectors?

SVM

Random Forest

K-Means

Q-Learning



6\. Which algorithm combines multiple decision trees?

Logistic Regression

Random Forest

PCA

Lasso



7\. Which learning technique uses rewards and penalties?

Supervised

Unsupervised

Reinforcement

Regression



8\. What does epsilon-greedy balance?

Bias and variance

Precision and recall

Exploration and exploitation

Training and testing



9\. Which function splits data into training and testing sets?

predict()

fit()

train_test_split()

transform()



10\. What is the range of the Silhouette Score?

0 to 1

-1 to +1

0 to 100

-10 to +10



Submit Answers

# Part 6: Last-Minute Preparation Strategy

If your viva is tomorrow, study in this order:

| Priority | Topics                                        | Time  |
| -------- | --------------------------------------------- | ----- |
| 1        | Basic ML concepts, supervised vs unsupervised | 5 min |
| 2        | Feature Engineering, PCA and LDA              | 5 min |
| 3        | Linear, Polynomial, Ridge and Lasso           | 8 min |
| 4        | Logistic Regression and SVM                   | 5 min |
| 5        | K-Means and DBSCAN                            | 5 min |
| 6        | Random Forest and Boosting                    | 4 min |
| 7        | Q-Learning                                    | 5 min |
| 8        | Python functions and evaluation metrics       | 5 min |

One important viva tip: For every experiment, remember these five things:

1. Aim – What are you doing?
2. Algorithm – Which algorithm are you using?
3. Dataset – Which data are you using?
4. Working – How does the algorithm work?
5. Evaluation – How do you measure its performance?

You do not need to memorize every line of code. You should understand what the algorithm does, why you use it, and how to interpret its output.

My recommendation: Give special attention to the differences between PCA and LDA, Ridge and Lasso, K-Means and DBSCAN, Bagging and Boosting, and Precision and Recall. These are particularly useful comparison questions in ML practical vivas.

If you want, I can:

- Prepare viva answers explaining PCA and LDA differences
- Describe how regularization reduces overfitting in Ridge and Lasso
- Summarize key performance metrics for binary classification models