# Basic calculation of Linear Regression slope
def simple_linear_regression(x, y):
    x_mean, y_mean = sum(x)/len(x), sum(y)/len(y)
    num = sum((x[i] - x_mean) * (y[i] - y_mean) for i in range(len(x)))
    den = sum((x[i] - x_mean) ** 2 for i in range(len(x)))
    slope = num / den
    intercept = y_mean - slope * x_mean
    return slope, intercept